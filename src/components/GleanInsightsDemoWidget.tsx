import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Github,
  Pause,
  Play,
  RefreshCw,
  Search,
  Server,
  ShieldAlert,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

interface ServiceNode {
  id: string;
  name: string;
  region: string;
  baseLatency: number;
  baseErrorRate: number;
  rpm: number;
  endpoint: string;
  probableCause: string;
  remediation: string[];
}

interface TelemetryPoint {
  time: string;
  latency: number;
  errorRate: number;
}

interface LogEntry {
  id: string;
  timestamp: string;
  service: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  traceId: string;
}

const SERVICES: ServiceNode[] = [
  {
    id: 'auth-service',
    name: 'auth-service',
    region: 'ap-south-1',
    baseLatency: 42,
    baseErrorRate: 0.3,
    rpm: 3420,
    endpoint: 'POST /v1/auth/refresh',
    probableCause:
      'Redis session cache miss spike caused fallback lookups to primary PostgreSQL replica.',
    remediation: [
      'Inspect cache eviction rate and increase maxmemory threshold on auth-redis-01.',
      'Enable short-lived local LRU fallback for public key verification.',
      'Verify connection pool saturation on pg-read-replica-2.',
    ],
  },
  {
    id: 'payments-api',
    name: 'payments-api',
    region: 'ap-south-1',
    baseLatency: 118,
    baseErrorRate: 0.8,
    rpm: 1280,
    endpoint: 'POST /v1/webhooks/stripe',
    probableCause:
      'Downstream payment webhook retries queued behind synchronous PDF invoice rendering.',
    remediation: [
      'Move PDF receipt rendering off the webhook handler into an async worker queue.',
      'Confirm idempotency key lookup index on StripeEvent(id).',
      'Increase upstream timeout circuit-breaker budget from 2s to 4s.',
    ],
  },
  {
    id: 'billing-worker',
    name: 'billing-worker',
    region: 'us-east-1',
    baseLatency: 84,
    baseErrorRate: 0.4,
    rpm: 640,
    endpoint: 'JOB recurring-invoice-cron',
    probableCause:
      'Concurrent batch lock contention during hourly recurring schedule evaluation.',
    remediation: [
      'Shard cron dispatch by tenantId hash across 4 worker buckets.',
      'Switch row lock acquisition to SKIP LOCKED semantics.',
      'Alert if batch execution window exceeds 45 seconds.',
    ],
  },
  {
    id: 'search-gateway',
    name: 'search-gateway',
    region: 'eu-central-1',
    baseLatency: 65,
    baseErrorRate: 0.2,
    rpm: 5110,
    endpoint: 'GET /v1/logs/search',
    probableCause:
      'Unbounded wildcard query triggered full partition scan on cold log indices.',
    remediation: [
      'Enforce mandatory time-range filter (max 24h) on gateway query validator.',
      'Pre-warm bloom filters for traceId and service labels.',
      'Rate-limit unindexed regex scans per API key.',
    ],
  },
];

const makeTraceId = () => Math.random().toString(16).slice(2, 10);

export const GleanInsightsDemoWidget: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [thresholdMs, setThresholdMs] = useState<number>(180);
  const [anomalyActiveFor, setAnomalyActiveFor] = useState<string | null>(null);
  const [historyByService, setHistoryByService] = useState<Record<string, TelemetryPoint[]>>(() => {
    const init: Record<string, TelemetryPoint[]> = {};
    const now = Date.now();
    SERVICES.forEach((svc) => {
      init[svc.id] = Array.from({ length: 20 }, (_, i) => {
        const t = new Date(now - (20 - i) * 1500);
        return {
          time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          latency: Math.max(18, Math.round(svc.baseLatency + (Math.random() - 0.5) * 22)),
          errorRate: Math.max(0.1, +(svc.baseErrorRate + (Math.random() - 0.5) * 0.35).toFixed(2)),
        };
      });
    });
    return init;
  });

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init-1',
      timestamp: new Date().toLocaleTimeString(),
      service: 'auth-service',
      level: 'INFO',
      message: 'Token verification pool healthy (98.7% cache hit ratio).',
      traceId: '9a3f21c8',
    },
    {
      id: 'init-2',
      timestamp: new Date().toLocaleTimeString(),
      service: 'payments-api',
      level: 'WARN',
      message: 'Webhook signature check completed in 214ms (approaching p95 budget).',
      traceId: '4e12b7d0',
    },
    {
      id: 'init-3',
      timestamp: new Date().toLocaleTimeString(),
      service: 'search-gateway',
      level: 'INFO',
      message: 'Query shard rebalance finished across 3 zones.',
      traceId: '7c88a12f',
    },
  ]);

  const [logLevelFilter, setLogLevelFilter] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR'>('ALL');
  const [logSearch, setLogSearch] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [rcaReport, setRcaReport] = useState<{
    serviceId: string;
    serviceName: string;
    detectedAt: string;
    peakLatency: number;
    errorRate: number;
    probableCause: string;
    endpoint: string;
    remediation: string[];
  } | null>(null);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0],
    [selectedServiceId]
  );

  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      const nowStr = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      setHistoryByService((prev) => {
        const next: Record<string, TelemetryPoint[]> = {};
        SERVICES.forEach((svc) => {
          const isSpiking = anomalyActiveFor === svc.id;
          const latencyJitter = isSpiking
            ? Math.round(thresholdMs + 65 + Math.random() * 140)
            : Math.max(18, Math.round(svc.baseLatency + (Math.random() - 0.45) * 28));
          const errJitter = isSpiking
            ? +(4.2 + Math.random() * 3.8).toFixed(2)
            : Math.max(0.1, +(svc.baseErrorRate + (Math.random() - 0.45) * 0.4).toFixed(2));
          const updated = [
            ...(prev[svc.id] || []),
            { time: nowStr, latency: latencyJitter, errorRate: errJitter },
          ];
          if (updated.length > 24) updated.shift();
          next[svc.id] = updated;
        });
        return next;
      });

      if (Math.random() > 0.35) {
        const targetSvc = anomalyActiveFor
          ? SERVICES.find((s) => s.id === anomalyActiveFor) || selectedService
          : SERVICES[Math.floor(Math.random() * SERVICES.length)];
        const isSpiking = anomalyActiveFor === targetSvc.id;
        const level: LogEntry['level'] = isSpiking
          ? Math.random() > 0.35
            ? 'ERROR'
            : 'WARN'
          : Math.random() > 0.85
          ? 'WARN'
          : 'INFO';
        const message = isSpiking
          ? level === 'ERROR'
            ? `Timeout on ${targetSvc.endpoint} — p95 exceeded ${thresholdMs}ms threshold.`
            : `Retry queue depth elevated on ${targetSvc.name} (${Math.floor(Math.random() * 40 + 18)} pending).`
          : level === 'WARN'
          ? `Transient latency drift on ${targetSvc.endpoint} (${targetSvc.baseLatency + 42}ms).`
          : `Processed ${Math.floor(Math.random() * 120 + 80)} reqs on ${targetSvc.endpoint} (200 OK).`;

        setLogs((prev) => [
          {
            id: `${Date.now()}-${Math.random()}`,
            timestamp: nowStr,
            service: targetSvc.name,
            level,
            message,
            traceId: makeTraceId(),
          },
          ...prev.slice(0, 29),
        ]);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [isStreaming, anomalyActiveFor, thresholdMs, selectedService]);

  const activeSeries = historyByService[selectedService.id] || [];
  const latestPoint = activeSeries[activeSeries.length - 1] || {
    latency: selectedService.baseLatency,
    errorRate: selectedService.baseErrorRate,
    time: 'Now',
  };

  const getServiceStatus = (svcId: string): 'Nominal' | 'Degraded' | 'Critical' => {
    const pts = historyByService[svcId] || [];
    const last = pts[pts.length - 1];
    if (!last) return 'Nominal';
    if (anomalyActiveFor === svcId || last.latency >= thresholdMs * 1.15 || last.errorRate >= 3.5) {
      return 'Critical';
    }
    if (last.latency >= thresholdMs * 0.85 || last.errorRate >= 1.2) {
      return 'Degraded';
    }
    return 'Nominal';
  };

  const handleInjectAnomaly = () => {
    setAnomalyActiveFor(selectedService.id);
    setRcaReport(null);
    const nowStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLogs((prev) => [
      {
        id: `spike-${Date.now()}`,
        timestamp: nowStr,
        service: selectedService.name,
        level: 'ERROR',
        message: `Anomaly injected: sudden spike on ${selectedService.endpoint} exceeding SLA threshold (${thresholdMs}ms).`,
        traceId: makeTraceId(),
      },
      ...prev.slice(0, 29),
    ]);
  };

  const handleRunRCA = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const pts = historyByService[selectedService.id] || [];
      const peak = Math.max(...pts.map((p) => p.latency), latestPoint.latency);
      const maxErr = Math.max(...pts.map((p) => p.errorRate), latestPoint.errorRate);
      setRcaReport({
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        detectedAt: new Date().toLocaleTimeString(),
        peakLatency: peak,
        errorRate: maxErr,
        probableCause: selectedService.probableCause,
        endpoint: selectedService.endpoint,
        remediation: selectedService.remediation,
      });
      setIsAnalyzing(false);
    }, 650);
  };

  const handleResolveAnomaly = () => {
    setAnomalyActiveFor(null);
    setRcaReport(null);
    const nowStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLogs((prev) => [
      {
        id: `resolve-${Date.now()}`,
        timestamp: nowStr,
        service: selectedService.name,
        level: 'INFO',
        message: `Incident resolved on ${selectedService.name}. Telemetry returning to nominal baseline.`,
        traceId: makeTraceId(),
      },
      ...prev.slice(0, 29),
    ]);
  };

  const filteredLogs = useMemo(() => {
    return logs.filter((entry) => {
      const matchesLevel = logLevelFilter === 'ALL' || entry.level === logLevelFilter;
      const q = logSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        entry.message.toLowerCase().includes(q) ||
        entry.service.toLowerCase().includes(q) ||
        entry.traceId.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [logs, logLevelFilter, logSearch]);

  const svgWidth = 600;
  const svgHeight = 180;
  const maxLatencyChart = Math.max(thresholdMs * 1.4, ...activeSeries.map((p) => p.latency), 220);

  const latencyPoints = activeSeries
    .map((pt, idx) => {
      const x = (idx / Math.max(1, activeSeries.length - 1)) * svgWidth;
      const y = svgHeight - (pt.latency / maxLatencyChart) * (svgHeight - 24) - 12;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = latencyPoints ? `${latencyPoints} ${svgWidth},${svgHeight} 0,${svgHeight}` : '';
  const thresholdY = svgHeight - (thresholdMs / maxLatencyChart) * (svgHeight - 24) - 12;
  const activeStatus = getServiceStatus(selectedService.id);

  return (
    <div className="bg-[#FBF9F6] border border-[#E5E0D8] rounded-[24px] p-5 sm:p-6 space-y-6 text-[#1F1E1C]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#4F5D75]">
            <span>Observability Simulator</span>
            <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
            <span className="text-[#6B6760]">GleanInsights Telemetry Console</span>
          </div>
          <h3 className="text-[20px] font-semibold text-[#1F1E1C] mt-1 tracking-[-0.01em]">
            AI-Powered Observability Platform
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://gleaninsights.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Website</span>
          </a>
          <a
            href="https://github.com/bhavneetkapasiya23-web/Glean-Insights"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
          <button
            type="button"
            onClick={() => setIsStreaming((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {isStreaming ? (
              <Pause className="w-3.5 h-3.5 text-[#4F5D75]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#3B6B56]" />
            )}
            <span>{isStreaming ? 'Pause Stream' : 'Resume Stream'}</span>
          </button>
        </div>
      </div>

      {/* Microservice Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SERVICES.map((svc) => {
          const pts = historyByService[svc.id] || [];
          const last = pts[pts.length - 1];
          const status = getServiceStatus(svc.id);
          const isSelected = svc.id === selectedService.id;

          return (
            <button
              type="button"
              key={svc.id}
              onClick={() => {
                setSelectedServiceId(svc.id);
                if (rcaReport && rcaReport.serviceId !== svc.id) {
                  setRcaReport(null);
                }
              }}
              className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#4F5D75]/[0.08] border-[#4F5D75]'
                  : 'bg-[#F6F3EE] border-[#E5E0D8] hover:border-[#C8C0B4]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[12px] font-semibold text-[#1F1E1C] truncate">
                  {svc.name}
                </span>
                <span
                  className={`text-[11px] font-medium flex items-center gap-1 shrink-0 ${
                    status === 'Critical'
                      ? 'text-[#8F4D3F]'
                      : status === 'Degraded'
                      ? 'text-[#8C6830]'
                      : 'text-[#3B6B56]'
                  }`}
                >
                  {status === 'Critical' ? (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  ) : status === 'Degraded' ? (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  {status}
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between font-mono tabular-nums">
                <span className="text-[18px] font-semibold text-[#1F1E1C]">
                  {last ? `${last.latency}ms` : `${svc.baseLatency}ms`}
                </span>
                <span className="text-[11px] text-[#6B6760]">
                  {last ? `${last.errorRate}% err` : `${svc.baseErrorRate}% err`}
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[#6B6760] font-mono truncate">
                {svc.region} · {svc.rpm.toLocaleString()} rpm
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Chart + RCA Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-mono text-[#6B6760]">
                <Server className="w-3.5 h-3.5 text-[#4F5D75]" />
                <span>{selectedService.endpoint}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5 mt-1 font-mono tabular-nums">
                <span className="text-[24px] font-semibold text-[#1F1E1C]">
                  {latestPoint.latency}ms
                </span>
                <span className="text-[12px] text-[#6B6760]">p95 latency</span>
                <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
                <span
                  className={`text-[13px] font-medium ${
                    latestPoint.errorRate >= 2 ? 'text-[#8F4D3F]' : 'text-[#3B6B56]'
                  }`}
                >
                  {latestPoint.errorRate}% error rate
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {anomalyActiveFor === selectedService.id ? (
                <button
                  type="button"
                  onClick={handleResolveAnomaly}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3B6B56] hover:bg-[#315A48] text-white text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Resolved</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleInjectAnomaly}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#8F4D3F] border border-[#D7BEB7] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Inject Spike</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleRunRCA}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] disabled:opacity-50 text-white text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {isAnalyzing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{isAnalyzing ? 'Analyzing...' : 'Run RCA'}</span>
              </button>
            </div>
          </div>

          <div className="relative h-[190px] w-full bg-[#FBF9F6] rounded-xl border border-[#E5E0D8] p-2 overflow-hidden">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="gleanWarmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={activeStatus === 'Critical' ? '#8F4D3F' : '#4F5D75'}
                    stopOpacity="0.2"
                  />
                  <stop
                    offset="100%"
                    stopColor={activeStatus === 'Critical' ? '#8F4D3F' : '#4F5D75'}
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              <line
                x1="0"
                y1={thresholdY}
                x2={svgWidth}
                y2={thresholdY}
                stroke="#8C6830"
                strokeWidth="1.4"
                strokeDasharray="6 4"
              />

              {areaPoints && <polygon points={areaPoints} fill="url(#gleanWarmGrad)" />}
              {latencyPoints && (
                <polyline
                  fill="none"
                  stroke={activeStatus === 'Critical' ? '#8F4D3F' : '#4F5D75'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={latencyPoints}
                />
              )}
            </svg>
            <div className="absolute top-2 left-3 text-[11px] font-mono text-[#8C6830]">
              SLA alert: {thresholdMs}ms
            </div>
            <div className="absolute bottom-2 right-3 text-[11px] font-mono text-[#6B6760]">
              {latestPoint.time}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <label
              htmlFor="glean-threshold"
              className="text-[12px] font-mono text-[#6B6760] flex items-center gap-2"
            >
              <Activity className="w-3.5 h-3.5 text-[#8C6830]" />
              <span>Alert Threshold</span>
            </label>
            <div className="flex items-center gap-3 flex-1 sm:max-w-xs">
              <input
                id="glean-threshold"
                type="range"
                min={80}
                max={320}
                step={10}
                value={thresholdMs}
                onChange={(e) => setThresholdMs(Number(e.target.value))}
                className="w-full accent-[#4F5D75] cursor-pointer"
              />
              <span className="font-mono text-[12px] text-[#1F1E1C] tabular-nums w-14 text-right">
                {thresholdMs}ms
              </span>
            </div>
          </div>
        </div>

        {/* AI Root-Cause Analysis Panel */}
        <div className="lg:col-span-4 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[15px] font-semibold text-[#1F1E1C]">Root-Cause Analysis</h4>
              <span className="text-[11px] font-mono text-[#6B6760] truncate">
                {selectedService.name}
              </span>
            </div>

            {!rcaReport ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-[14px] text-[#6B6760] leading-relaxed">
                  Inject a latency spike on any service or run diagnosis to inspect probable causes
                  and remediation steps.
                </p>
                <button
                  type="button"
                  onClick={handleRunRCA}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#4F5D75] border border-[#E5E0D8] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAnalyzing ? 'Inspecting...' : 'Diagnose Service'}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-[13px]">
                <div className="pb-2 border-b border-[#E5E0D8] flex items-center justify-between font-mono tabular-nums text-[12px]">
                  <span className="text-[#6B6760]">
                    Peak: <strong className="text-[#1F1E1C]">{rcaReport.peakLatency}ms</strong>
                  </span>
                  <span className="text-[#6B6760]">
                    Err:{' '}
                    <strong
                      className={
                        rcaReport.errorRate >= 2 ? 'text-[#8F4D3F]' : 'text-[#3B6B56]'
                      }
                    >
                      {rcaReport.errorRate}%
                    </strong>
                  </span>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#4F5D75] mb-1">
                    Probable Cause
                  </div>
                  <p className="text-[#1F1E1C] leading-relaxed">{rcaReport.probableCause}</p>
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#3B6B56] mb-1.5">
                    Recommended Actions
                  </div>
                  <ul className="space-y-1.5 text-[#6B6760] list-disc list-inside leading-relaxed">
                    {rcaReport.remediation.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E5E0D8] flex items-center justify-between text-[11px] font-mono text-[#6B6760]">
            <span>{rcaReport ? `Diagnosed ${rcaReport.detectedAt}` : 'Ready'}</span>
            {anomalyActiveFor && (
              <button
                type="button"
                onClick={handleResolveAnomaly}
                className="text-[#3B6B56] hover:underline cursor-pointer"
              >
                Clear Incident
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Distributed Log Stream */}
      <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#4F5D75]" />
            <h4 className="text-[15px] font-semibold text-[#1F1E1C]">Distributed Log Stream</h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6B6760] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Filter service or trace..."
                className="pl-8 pr-3 py-1.5 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75] w-48"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#FBF9F6] rounded-full border border-[#E5E0D8]">
              {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map((lvl) => (
                <button
                  type="button"
                  key={lvl}
                  onClick={() => setLogLevelFilter(lvl)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                    logLevelFilter === lvl
                      ? 'bg-[#4F5D75] text-white'
                      : 'text-[#6B6760] hover:text-[#1F1E1C]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-h-56 overflow-y-auto divide-y divide-[#E5E0D8] font-mono text-[12px]">
          {filteredLogs.length === 0 ? (
            <div className="p-6 text-center text-[#6B6760]">
              No log entries match your current filter.
            </div>
          ) : (
            filteredLogs.map((entry) => (
              <div
                key={entry.id}
                className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 hover:bg-[#FBF9F6]"
              >
                <span className="text-[#6B6760] tabular-nums shrink-0">{entry.timestamp}</span>
                <span
                  className={`font-semibold w-12 shrink-0 ${
                    entry.level === 'ERROR'
                      ? 'text-[#8F4D3F]'
                      : entry.level === 'WARN'
                      ? 'text-[#8C6830]'
                      : 'text-[#3B6B56]'
                  }`}
                >
                  {entry.level}
                </span>
                <span className="text-[#4F5D75] w-32 shrink-0 truncate">{entry.service}</span>
                <span className="text-[#1F1E1C] flex-1 min-w-0 truncate">{entry.message}</span>
                <span className="text-[#6B6760] text-[11px] shrink-0">trace:{entry.traceId}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
