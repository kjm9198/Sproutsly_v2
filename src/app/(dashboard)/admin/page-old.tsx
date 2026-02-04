"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Shield, Zap, Crown, Ban, Eye, EyeOff, Edit2, X, Minus, Plus, CreditCard, Flame } from "lucide-react";
import { useState } from "react";
import { Id } from "../../../../convex/_generated/dataModel";
import { SystemErrorOverlay } from "@/components/admin/SystemErrorOverlay";

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminContent />
    </AdminGuard>
  );
}

interface UserData {
  _id: Id<"users">;
  displayName: string;
  username: string;
  email: string;
  ageTrack: string;
  role: string;
  isBanned?: boolean;
  banReason?: string;
  isStealth?: boolean;
  progress?: {
    totalXP: number;
    currentLevel: number;
    currentStreak: number;
  };
  subscription?: {
    status: string;
  };
  adminOverride?: {
    hasAccess: boolean;
    reason?: string;
  };
}

function AdminContent() {
  const stats = useQuery(api.admin.getSystemStats);
  const users = useQuery(api.admin.getAllUsers);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [systemError, setSystemError] = useState<string | null>(null);
  
  const updateUser = useMutation(api.users.updateUserOperational);

  // XP Control State
  const [xpMode, setXpMode] = useState<"add" | "absolute">("add");
  const [xpValue, setXpValue] = useState(100);

  const handleOperation = async (
    operation: string,
    data?: any
  ) => {
    if (!selectedUser) return;

    try {
      await updateUser({
        userId: selectedUser._id,
        operation: operation as any,
        data,
      });
      setSelectedUser(null);
    } catch (error: any) {
      setSystemError(error.message || "Operation failed");
    }
  };

  const hasPro = (user: UserData) => 
    user.subscription?.status === "active" || user.adminOverride?.hasAccess === true;

  return (
    <div className="flex-1 h-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* System Error Overlay */}
      <AnimatePresence>
        {systemError && (
          <SystemErrorOverlay
            error={systemError}
            onDismiss={() => setSystemError(null)}
          />
        )}
      </AnimatePresence>

      {/* Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(34,211,238,0.01)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />

      {/* Main Content */}
      <div className="relative z-10 h-full overflow-y-auto p-6 md:p-8 space-y-8">
        
        {/* Tactical Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              <Shield className="w-7 h-7 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-4xl font-black uppercase tracking-wider text-white font-mono">
                Command Center
              </h1>
              <p className="text-sm text-slate-500 uppercase tracking-widest">
                Tactical User Administration
              </p>
            </div>
          </div>

          {/* Network Health Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-white/[0.02] backdrop-blur-xl border border-slate-800/50 rounded-lg relative overflow-hidden group hover:border-indigo-500/30 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Total Neural Links</p>
                  <h3 className="text-5xl font-black text-white tracking-tight">
                    {stats?.totalUsers || 0}
                  </h3>
                </div>
                <Users className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,1)]" />
                <span className="text-[10px] font-mono text-emerald-400 uppercase">Live</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-white/[0.02] backdrop-blur-xl border border-slate-800/50 rounded-lg relative overflow-hidden group hover:border-purple-500/30 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Premium Operatives</p>
                  <h3 className="text-5xl font-black text-white tracking-tight">
                    {users?.filter(u => hasPro(u)).length || 0}
                  </h3>
                </div>
                <Crown className="w-8 h-8 text-purple-400" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Zap size={12} className="text-purple-400" />
                <span className="text-[10px] font-mono text-purple-400 uppercase">Overclocked</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white/[0.02] backdrop-blur-xl border border-slate-800/50 rounded-lg relative overflow-hidden group hover:border-red-500/30 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Sanctioned</p>
                  <h3 className="text-5xl font-black text-white tracking-tight">
                    {users?.filter(u => u.isBanned).length || 0}
                  </h3>
                </div>
                <Ban className="w-8 h-8 text-red-400" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-400 rounded-full" />
                <span className="text-[10px] font-mono text-red-400 uppercase">Restricted</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Operative Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black uppercase tracking-wider text-slate-400 font-mono">
              Operative Registry
            </h2>
            <span className="text-xs font-mono text-slate-600">
              {users?.length || 0} TOTAL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {users?.map((user, index) => (
              <OperativeCard
                key={user._id}
                user={user}
                index={index}
                onSelect={() => setSelectedUser(user)}
                hasPro={hasPro(user)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Slide-out Control Panel */}
      <AnimatePresence>
        {selectedUser && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setSelectedUser(null)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-slate-900/95 backdrop-blur-xl border-l border-slate-800/50 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] z-50 overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-wider text-white font-mono">
                      User Control Panel
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">{selectedUser.email}</p>
                  </div>
                  <button
                    onClick={() => setSelectedUser(null)}
                    className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
                  >
                    <X size={18} className="text-slate-400" />
                  </button>
                </div>

                {/* User Info */}
                <div className="p-4 bg-white/[0.02] border border-slate-800 rounded-lg space-y-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full ${
                      selectedUser.isBanned 
                        ? "bg-red-500/20 border-2 border-red-500/50" 
                        : hasPro(selectedUser)
                        ? "bg-purple-500/20 border-2 border-purple-500/50"
                        : "bg-slate-800 border border-slate-700"
                    } flex items-center justify-center text-lg font-bold`}>
                      {selectedUser.displayName[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white">{selectedUser.displayName}</p>
                      <p className="text-xs text-slate-500 font-mono">@{selectedUser.username}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    {hasPro(selectedUser) && (
                      <span className="px-2 py-1 bg-purple-500/20 border border-purple-500/40 rounded text-[9px] font-bold uppercase tracking-wider text-purple-400">
                        <Crown size={10} className="inline mr-1" />
                        Pro
                      </span>
                    )}
                    {selectedUser.isBanned && (
                      <span className="px-2 py-1 bg-red-500/20 border border-red-500/40 rounded text-[9px] font-bold uppercase tracking-wider text-red-400">
                        <Ban size={10} className="inline mr-1" />
                        Banned
                      </span>
                    )}
                    {selectedUser.role === "admin" && (
                      <span className="px-2 py-1 bg-indigo-500/20 border border-indigo-500/40 rounded text-[9px] font-bold uppercase tracking-wider text-indigo-400">
                        <Shield size={10} className="inline mr-1" />
                        Admin
                      </span>
                    )}
                  </div>
                </div>

                {/* XP Control */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Zap size={14} />
                    Experience Points
                  </h4>
                  <div className="p-4 bg-white/[0.02] border border-slate-800 rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 uppercase">Current XP</span>
                      <span className="text-2xl font-black text-white">{selectedUser.progress?.totalXP || 0}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setXpMode("add")}
                        className={`flex-1 px-3 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                          xpMode === "add"
                            ? "bg-indigo-500 text-white"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                        }`}
                      >
                        Add/Subtract
                      </button>
                      <button
                        onClick={() => setXpMode("absolute")}
                        className={`flex-1 px-3 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                          xpMode === "absolute"
                            ? "bg-indigo-500 text-white"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                        }`}
                      >
                        Set Absolute
                      </button>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="range"
                        min={xpMode === "add" ? -5000 : 0}
                        max={xpMode === "add" ? 5000 : 10000}
                        value={xpValue}
                        onChange={(e) => setXpValue(Number(e.target.value))}
                        className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer slider-thumb"
                      />
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setXpValue(Math.max(xpMode === "add" ? -5000 : 0, xpValue - 100))}
                          className="p-2 bg-slate-800 hover:bg-slate-700 rounded transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-lg font-black text-white">
                          {xpMode === "add" && xpValue >= 0 ? "+" : ""}{xpValue}
                        </span>
                        <button
                          onClick={() => setXpValue(Math.min(xpMode === "add" ? 5000 : 10000, xpValue + 100))}
                          className="p-2 bg-slate-800 hover:bg-slate-700 rounded transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => handleOperation("xp", {
                        [xpMode === "add" ? "xpAmount" : "xpAbsolute"]: xpValue
                      })}
                      className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 rounded-lg text-sm font-bold uppercase tracking-wider text-white transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    >
                      Apply XP Change
                    </button>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Quick Actions</h4>
                  
                  <button
                    onClick={() => handleOperation(
                      selectedUser.isBanned ? "unban" : "ban",
                      selectedUser.isBanned ? undefined : { banReason: "Admin action" }
                    )}
                    className={`w-full px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
                      selectedUser.isBanned
                        ? "bg-emerald-600/20 border-2 border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30"
                        : "bg-red-600/20 border-2 border-red-500/40 text-red-400 hover:bg-red-600/30"
                    }`}
                  >
                    <Ban size={14} className="inline mr-2" />
                    {selectedUser.isBanned ? "Unban User" : "Ban User"}
                  </button>

                  <button
                    onClick={() => handleOperation("subscription", {
                      isPremium: !hasPro(selectedUser),
                      reason: "Admin grant"
                    })}
                    className={`w-full px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
                      hasPro(selectedUser)
                        ? "bg-slate-700/50 border-2 border-slate-600 text-slate-400 hover:bg-slate-700"
                        : "bg-purple-600/20 border-2 border-purple-500/40 text-purple-400 hover:bg-purple-600/30"
                    }`}
                  >
                    <CreditCard size={14} className="inline mr-2" />
                    {hasPro(selectedUser) ? "Revoke Pro Access" : "Grant Pro Access"}
                  </button>

                  <button
                    onClick={() => handleOperation("stealth", {
                      isStealth: !selectedUser.isStealth
                    })}
                    className="w-full px-4 py-3 bg-slate-800/50 border-2 border-slate-700 hover:bg-slate-800 rounded-lg text-sm font-bold uppercase tracking-wider text-slate-400 transition-all"
                  >
                    {selectedUser.isStealth ? <Eye size={14} className="inline mr-2" /> : <EyeOff size={14} className="inline mr-2" />}
                    {selectedUser.isStealth ? "Disable Stealth" : "Enable Stealth"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function OperativeCard({ 
  user, 
  index, 
  onSelect,
  hasPro
}: { 
  user: UserData; 
  index: number; 
  onSelect: () => void;
  hasPro: boolean;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onSelect}
      className={`w-full p-4 bg-white/[0.02] backdrop-blur-xl border rounded-lg relative overflow-hidden group hover:scale-[1.02] transition-all text-left ${
        user.isBanned
          ? "border-red-500/30 hover:border-red-500/50"
          : hasPro
          ? "border-purple-500/20 hover:border-purple-500/40"
          : "border-slate-800 hover:border-slate-700"
      }`}
    >
      {/* Background Glow */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${
        user.isBanned
          ? "bg-gradient-to-br from-red-500/10 via-transparent to-transparent"
          : hasPro
          ? "bg-gradient-to-br from-purple-500/10 via-transparent to-transparent"
          : "bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent"
      }`} />

      {/* Scanlines for banned users */}
      {user.isBanned && (
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(239,68,68,0.05)_50%)] bg-[size:100%_2px] pointer-events-none" />
      )}

      <div className="relative z-10 space-y-3">
        {/* User Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${
              user.isBanned 
                ? "bg-red-500/20 border-2 border-red-500/50" 
                : hasPro
                ? "bg-purple-500/20 border-2 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                : "bg-slate-800 border border-slate-700"
            } flex items-center justify-center text-sm font-bold`}>
              {user.displayName[0].toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-white">{user.displayName}</p>
              <p className="text-[10px] text-slate-500 font-mono">@{user.username}</p>
            </div>
          </div>
          
          {hasPro && (
            <Crown size={16} className="text-purple-400 animate-pulse" />
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs">
          <div>
            <p className="text-slate-600 uppercase tracking-wider">XP</p>
            <p className="text-white font-bold">{user.progress?.totalXP || 0}</p>
          </div>
          <div>
            <p className="text-slate-600 uppercase tracking-wider">Level</p>
            <p className="text-white font-bold">{user.progress?.currentLevel || 1}</p>
          </div>
          <div>
            <p className="text-slate-600 uppercase tracking-wider flex items-center gap-1">
              <Flame size={10} className="text-orange-500" />
              Streak
            </p>
            <p className="text-white font-bold">{user.progress?.currentStreak || 0}D</p>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex gap-2 flex-wrap">
          {user.isBanned && (
            <span className="px-2 py-0.5 bg-red-500/20 border border-red-500/40 rounded text-[8px] font-bold uppercase tracking-wider text-red-400">
              Banned
            </span>
          )}
          {user.role === "admin" && (
            <span className="px-2 py-0.5 bg-indigo-500/20 border border-indigo-500/40 rounded text-[8px] font-bold uppercase tracking-wider text-indigo-400">
              Admin
            </span>
          )}
          {user.isStealth && (
            <span className="px-2 py-0.5 bg-slate-700/50 border border-slate-600 rounded text-[8px] font-bold uppercase tracking-wider text-slate-400">
              Stealth
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
