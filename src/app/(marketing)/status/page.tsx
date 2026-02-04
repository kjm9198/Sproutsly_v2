"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Activity,
  Server,
  Database,
  Globe,
  Shield,
  Wifi,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  RefreshCw,
  Terminal
} from "lucide-react";

interface ServiceStatus {
  name: string;
  code: string;
  status: "operational" | "degraded" | "outage";
  latency: number;
  uptime: string;
}

const services: ServiceStatus[] = [
  { name: "Web Application", code: "WEB_APP", status: "operational", latency: 45, uptime: "99.99%" },
  { name: "API Gateway", code: "API_GW", status: "operational", latency: 23, uptime: "99.98%" },
  { name: "Database Cluster", code: "DB_CLUSTER", status: "operational", latency: 12, uptime: "99.99%" },
  { name: "Authentication", code: "AUTH_SVC", status: "operational", latency: 67, uptime: "99.97%" },
  { name: "Code Execution", code: "CODE_EXEC", status: "operational", latency: 156, uptime: "99.95%" },
  { name: "CDN / Assets", code: "CDN_EDGE", status: "operational", latency: 8, uptime: "100%" },
];

interface Incident {
  id: string;
  title: string;
  status: "resolved" | "monitoring" | "investigating";
  timestamp: string;
  description: string;
}

const recentIncidents: Incident[] = [
  {
    id: "INC-2024-001",
    title: "Elevated API Latency",
    status: "resolved",
    timestamp: "2024-01-28 14:30 UTC",
    description: "Brief spike in API response times. Root cause identified and mitigated."
  },
];

function StatusBadge({ status }: { status: "operational" | "degraded" | "outage" }) {
  const config = {
    operational: { color: "emerald", icon: CheckCircle2, label: "OPERATIONAL" },
    degraded: { color: "amber", icon: AlertTriangle, label: "DEGRADED" },
    outage: { color: "red", icon: XCircle, label: "OUTAGE" },
  };
  const { color, icon: Icon, label } = config[status];

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 border border-${color}-500/30 bg-${color}-500/10`}>
      <Icon className={`w-3 h-3 text-${color}-400`} />
      <span className={`text-[9px] font-mono font-bold text-${color}-400 uppercase tracking-wider`}>
        {label}
      </span>
    </div>
  );
}

function ServiceRow({ service }: { service: ServiceStatus }) {
  const statusColors = {
    operational: "emerald",
    degraded: "amber",
    outage: "red",
  };
  const color = statusColors[service.status];

  return (
    <div className="grid grid-cols-12 gap-4 items-center py-3 px-4 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
      <div className="col-span-4 flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full bg-${color}-500`} />
        <div>
          <span className="text-[10px] font-mono text-purple-400">{service.code}</span>
          <p className="text-[10px] font-mono text-slate-500">{service.name}</p>
        </div>
      </div>
      <div className="col-span-3">
        <span className={`text-[9px] font-mono font-bold text-${color}-400 uppercase`}>
          {service.status}
        </span>
      </div>
      <div className="col-span-2 text-right">
        <span className="text-[10px] font-mono text-slate-400">{service.latency}ms</span>
      </div>
      <div className="col-span-3 text-right">
        <span className="text-[10px] font-mono text-slate-400">{service.uptime}</span>
      </div>
    </div>
  );
}

export default function StatusPage() {
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setLastUpdated(new Date().toISOString());
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date().toISOString());
      setIsRefreshing(false);
    }, 1000);
  };

  const allOperational = services.every(s => s.status === "operational");

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="relative max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="border border-white/[0.06] bg-slate-900/30 mb-8">
          <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest">
                SYSTEM_STATUS.log
              </span>
            </div>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 text-[9px] font-mono text-slate-500 hover:text-slate-300 transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
              REFRESH
            </button>
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-mono font-bold text-slate-200 mb-3" style={{ textShadow: '0 0 20px rgba(139, 92, 246, 0.3)' }}>
                  System Status
                </h1>
                <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
                  Real-time operational status of Sproutsly infrastructure components.
                </p>
              </div>
              {allOperational && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 px-4 py-2 border border-emerald-500/30 bg-emerald-500/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    All Systems Operational
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </header>

        {/* Scanline Divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mb-8" />

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { icon: Server, label: "SERVICES", value: services.length.toString(), status: "online" },
            { icon: Wifi, label: "AVG_LATENCY", value: Math.round(services.reduce((a, b) => a + b.latency, 0) / services.length) + "ms", status: "good" },
            { icon: Shield, label: "UPTIME_30D", value: "99.97%", status: "excellent" },
            { icon: Globe, label: "REGIONS", value: "3", status: "active" },
          ].map((stat) => (
            <div key={stat.label} className="border border-white/[0.06] bg-slate-900/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className="w-4 h-4 text-purple-400" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
              <p className="text-xl font-mono font-bold text-slate-200">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Services Table */}
        <section className="border border-white/[0.06] bg-slate-900/30 mb-8">
          <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                Service Components
              </span>
            </div>
          </div>
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-white/[0.06] bg-white/[0.01]">
            <div className="col-span-4 text-[9px] font-mono text-slate-500 uppercase">Service</div>
            <div className="col-span-3 text-[9px] font-mono text-slate-500 uppercase">Status</div>
            <div className="col-span-2 text-right text-[9px] font-mono text-slate-500 uppercase">Latency</div>
            <div className="col-span-3 text-right text-[9px] font-mono text-slate-500 uppercase">Uptime (30d)</div>
          </div>
          
          {/* Table Rows */}
          <div>
            {services.map((service) => (
              <ServiceRow key={service.code} service={service} />
            ))}
          </div>
        </section>

        {/* Recent Incidents */}
        <section className="border border-white/[0.06] bg-slate-900/30">
          <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                Recent Incidents
              </span>
            </div>
          </div>
          
          <div className="p-4">
            {recentIncidents.length > 0 ? (
              <div className="space-y-3">
                {recentIncidents.map((incident) => (
                  <div key={incident.id} className="border border-white/[0.04] bg-white/[0.01] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] font-mono text-slate-500">{incident.id}</span>
                        <span className="text-[11px] font-mono text-slate-300">{incident.title}</span>
                      </div>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                        incident.status === "resolved" 
                          ? "bg-emerald-500/10 text-emerald-400" 
                          : incident.status === "monitoring"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-red-500/10 text-red-400"
                      }`}>
                        {incident.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 mb-2">{incident.description}</p>
                    <div className="flex items-center gap-2 text-[9px] font-mono text-slate-600">
                      <Clock className="w-3 h-3" />
                      {incident.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 className="w-8 h-8 text-emerald-500/50 mx-auto mb-3" />
                <p className="text-[11px] font-mono text-slate-500">No incidents in the last 90 days</p>
              </div>
            )}
          </div>
        </section>

        {/* Last Updated */}
        <div className="mt-6 text-center">
          <p className="text-[9px] font-mono text-slate-600">
            Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : 'Loading...'}
          </p>
        </div>
      </div>
    </div>
  );
}
