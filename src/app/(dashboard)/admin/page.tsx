"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Shield, Zap, Crown, Ban, Eye, EyeOff, 
  ChevronRight, Minus, Plus, Check, X, AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { Id } from "../../../../convex/_generated/dataModel";
import { SystemErrorOverlay } from "@/components/admin/SystemErrorOverlay";

export default function AdminPage() {
  return (
    <AdminGuard>
      <TacticalDashboard />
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

function TacticalDashboard() {
  const stats = useQuery(api.admin.getSystemStats);
  const users = useQuery(api.admin.getAllUsers);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [systemError, setSystemError] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'pro' | 'banned'>('all');
  
  // XP Control State
  const [xpMode, setXpMode] = useState<'add' | 'absolute'>('add');
  const [xpValue, setXpValue] = useState(0);
  
  const updateUser = useMutation(api.users.updateUserOperational);
  const banUser = useMutation(api.admin.banUser);
  const unbanUser = useMutation(api.admin.unbanUser);
  const grantProAccess = useMutation(api.admin.grantProAccess);
  const revokeProAccess = useMutation(api.admin.revokeProAccess);

  if (!stats || !users) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 flex items-center justify-center">
        <div className="text-cyan-400 font-mono animate-pulse">
          [ INITIALIZING NEURAL MATRIX...]
        </div>
      </div>
    );
  }

  const isPro = (user: UserData) => user.subscription?.status === "active" || !!user.adminOverride?.hasAccess;
  const isBanned = (user: UserData) => !!user.isBanned;

  const filteredUsers = users.filter((user) => {
    if (activeTab === 'pro') return isPro(user);
    if (activeTab === 'banned') return isBanned(user);
    return true;
  });

  const handleXPAdjust = async () => {
    if (!selectedUser) return;
    
    try {
      if (xpMode === 'add') {
        await updateUser({
          userId: selectedUser._id,
          operation: "xp",
          data: {
            xpAmount: xpValue,
          },
        });
      } else {
        await updateUser({
          userId: selectedUser._id,
          operation: "xp",
          data: {
            xpAbsolute: xpValue,
          },
        });
      }
      setXpValue(0);
    } catch (error: any) {
      setSystemError(error.message || "XP adjustment failed");
    }
  };

  const handleBanToggle = async () => {
    if (!selectedUser) return;
    
    try {
      if (isBanned(selectedUser)) {
        await unbanUser({ userId: selectedUser._id });
      } else {
        await banUser({
          userId: selectedUser._id,
          reason: "Admin action via Command Center",
        });
      }
    } catch (error: any) {
      setSystemError(error.message || "Ban operation failed");
    }
  };

  const handleProToggle = async () => {
    if (!selectedUser) return;
    
    try {
      if (isPro(selectedUser)) {
        await revokeProAccess({ userId: selectedUser._id });
      } else {
        await grantProAccess({
          userId: selectedUser._id,
          reason: "Admin grant via Command Center",
        });
      }
    } catch (error: any) {
      setSystemError(error.message || "Pro access operation failed");
    }
  };

  const handleStealthToggle = async () => {
    if (!selectedUser) return;
    
    try {
      await updateUser({
        userId: selectedUser._id,
        operation: "stealth",
        data: {
          isStealth: !selectedUser.isStealth,
        },
      });
    } catch (error: any) {
      setSystemError(error.message || "Stealth toggle failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 relative overflow-hidden">
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent bg-[length:100%_4px] animate-[scan_8s_linear_infinite]" />
      </div>

      {/* System Error Overlay */}
      <AnimatePresence>
        {systemError && (
          <SystemErrorOverlay
            message={systemError}
            onClose={() => setSystemError(null)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 p-8 max-w-[1920px] mx-auto">
        {/* Tactical Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h1 className="text-4xl font-mono font-bold tracking-wider">
              <span className="text-cyan-400">[</span>
              <span className="text-white">ADMIN COMMAND CENTER</span>
              <span className="text-cyan-400">]</span>
            </h1>
          </div>
          <p className="text-cyan-400/60 font-mono text-sm ml-11">
            Full-Spectrum Operative Management · Neural Link Status Monitoring
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Neural Links */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('all')}
            className={`relative group text-left ${activeTab === 'all' ? 'ring-2 ring-cyan-400' : ''} rounded-xl`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-white/[0.02] backdrop-blur-xl border border-cyan-500/20 rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-6 h-6 text-cyan-400" />
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{stats.totalUsers}</div>
                  <div className="text-xs text-cyan-400/60 font-mono">TOTAL</div>
                </div>
              </div>
              <div className="text-sm font-mono text-cyan-400/80">Neural Links Connected</div>
            </div>
          </motion.button>

          {/* Premium Operatives */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('pro')}
            className={`relative group text-left ${activeTab === 'pro' ? 'ring-2 ring-purple-400' : ''} rounded-xl`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-white/[0.02] backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <Crown className="w-6 h-6 text-purple-400" />
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{stats.premiumUsers}</div>
                  <div className="text-xs text-purple-400/60 font-mono">PREMIUM</div>
                </div>
              </div>
              <div className="text-sm font-mono text-purple-400/80">Premium Operatives</div>
            </div>
          </motion.button>

          {/* Sanctioned */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('banned')}
            className={`relative group text-left ${activeTab === 'banned' ? 'ring-2 ring-red-400' : ''} rounded-xl`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative bg-white/[0.02] backdrop-blur-xl border border-red-500/20 rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <Ban className="w-6 h-6 text-red-400" />
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{stats.bannedUsers}</div>
                  <div className="text-xs text-red-400/60 font-mono">SANCTIONED</div>
                </div>
              </div>
              <div className="text-sm font-mono text-red-400/80">Banned Accounts</div>
            </div>
          </motion.button>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-2.5 rounded-lg font-mono text-sm font-bold tracking-wider transition-all duration-200 border ${
              activeTab === 'all'
                ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                : 'bg-white/[0.02] border-white/10 text-white/40 hover:text-white/60 hover:border-white/20'
            }`}
          >
            [ ALL_OPERATIVES ]
          </button>
          <button
            onClick={() => setActiveTab('pro')}
            className={`px-6 py-2.5 rounded-lg font-mono text-sm font-bold tracking-wider transition-all duration-200 border ${
              activeTab === 'pro'
                ? 'bg-purple-500/20 border-purple-500 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                : 'bg-white/[0.02] border-white/10 text-white/40 hover:text-white/60 hover:border-white/20'
            }`}
          >
            [ PRO_MODS ]
          </button>
          <button
            onClick={() => setActiveTab('banned')}
            className={`px-6 py-2.5 rounded-lg font-mono text-sm font-bold tracking-wider transition-all duration-200 border ${
              activeTab === 'banned'
                ? 'bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                : 'bg-white/[0.02] border-white/10 text-white/40 hover:text-white/60 hover:border-white/20'
            }`}
          >
            [ SANCTIONED ]
          </button>
        </div>

        {/* Operatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredUsers.map((user) => (
            <OperativeCard
              key={user._id}
              user={user}
              isPro={isPro(user)}
              isBanned={isBanned(user)}
              isSelected={selectedUser?._id === user._id}
              onClick={() => {
                setSelectedUser(user);
                setDrawerOpen(true);
              }}
            />
          ))}
          {filteredUsers.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-2xl">
              <div className="text-white/20 font-mono text-lg uppercase tracking-[0.2em]">
                No Operatives Found in This Sector
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Slide-Out Control Panel */}
      <AnimatePresence>
        {drawerOpen && selectedUser && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[500px] bg-slate-950/95 backdrop-blur-xl border-l border-cyan-500/30 z-50 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="sticky top-0 bg-slate-950/95 border-b border-cyan-500/30 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-cyan-400" />
                    <h2 className="text-xl font-mono font-bold text-white">
                      CONTROL PANEL
                    </h2>
                  </div>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="text-cyan-400/60 hover:text-cyan-400 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                {/* Operative Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    {isPro(selectedUser) && (
                      <Crown className="w-4 h-4 text-purple-400" />
                    )}
                    <span className="text-white font-mono font-bold">
                      {selectedUser.displayName}
                    </span>
                    {selectedUser.isStealth && (
                      <EyeOff className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                  <div className="text-sm text-cyan-400/60 font-mono">
                    @{selectedUser.username}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <Zap className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">
                      {selectedUser.progress?.totalXP || 0} XP
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-cyan-400/60">
                      LEVEL {selectedUser.progress?.currentLevel || 1}
                    </span>
                  </div>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-6 space-y-6">
                {/* XP Control */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider">
                      XP Control
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setXpMode('add')}
                        className={`px-3 py-1 text-xs font-mono rounded ${
                          xpMode === 'add'
                            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                            : 'text-cyan-400/40 border border-transparent hover:text-cyan-400/60'
                        } transition-colors`}
                      >
                        ADD
                      </button>
                      <button
                        onClick={() => setXpMode('absolute')}
                        className={`px-3 py-1 text-xs font-mono rounded ${
                          xpMode === 'absolute'
                            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                            : 'text-cyan-400/40 border border-transparent hover:text-cyan-400/60'
                        } transition-colors`}
                      >
                        SET
                      </button>
                    </div>
                  </div>

                  <div className="bg-white/[0.02] border border-cyan-500/20 rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono text-cyan-400/60">
                        {xpMode === 'add' ? 'Adjust by:' : 'Set to:'}
                      </span>
                      <span className="text-2xl font-bold text-white font-mono">
                        {xpValue >= 0 && xpMode === 'add' && '+'}
                        {xpValue}
                      </span>
                    </div>

                    <input
                      type="range"
                      min={xpMode === 'add' ? -5000 : 0}
                      max={xpMode === 'add' ? 5000 : 10000}
                      value={xpValue}
                      onChange={(e) => setXpValue(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                        [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                        [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:shadow-lg 
                        [&::-webkit-slider-thumb]:shadow-cyan-400/50"
                    />

                    <button
                      onClick={handleXPAdjust}
                      className="w-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 
                        border border-cyan-500/30 text-cyan-400 font-mono font-bold py-3 rounded-lg 
                        transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      APPLY XP CHANGE
                    </button>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-4">
                  <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider">
                    Quick Actions
                  </h3>

                  {/* Ban/Unban */}
                  <button
                    onClick={handleBanToggle}
                    className={`w-full ${
                      isBanned(selectedUser)
                        ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 hover:from-emerald-500/30 hover:to-green-500/30 border-emerald-500/30 text-emerald-400'
                        : 'bg-gradient-to-r from-red-500/20 to-orange-500/20 hover:from-red-500/30 hover:to-orange-500/30 border-red-500/30 text-red-400'
                    } border font-mono font-bold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2`}
                  >
                    {isBanned(selectedUser) ? (
                      <>
                        <Check className="w-4 h-4" />
                        REMOVE BAN
                      </>
                    ) : (
                      <>
                        <Ban className="w-4 h-4" />
                        BAN OPERATIVE
                      </>
                    )}
                  </button>

                  {/* Pro Access */}
                  <button
                    onClick={handleProToggle}
                    className={`w-full ${
                      isPro(selectedUser)
                        ? 'bg-gradient-to-r from-slate-500/20 to-gray-500/20 hover:from-slate-500/30 hover:to-gray-500/30 border-slate-500/30 text-slate-400'
                        : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border-purple-500/30 text-purple-400'
                    } border font-mono font-bold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2`}
                  >
                    {isPro(selectedUser) ? (
                      <>
                        <X className="w-4 h-4" />
                        REVOKE PRO ACCESS
                      </>
                    ) : (
                      <>
                        <Crown className="w-4 h-4" />
                        GRANT PRO ACCESS
                      </>
                    )}
                  </button>

                  {/* Stealth Mode */}
                  <button
                    onClick={handleStealthToggle}
                    className={`w-full ${
                      selectedUser.isStealth
                        ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 hover:from-emerald-500/30 hover:to-green-500/30 border-emerald-500/30 text-emerald-400'
                        : 'bg-gradient-to-r from-slate-500/20 to-gray-500/20 hover:from-slate-500/30 hover:to-gray-500/30 border-slate-500/30 text-slate-400'
                    } border font-mono font-bold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2`}
                  >
                    {selectedUser.isStealth ? (
                      <>
                        <Eye className="w-4 h-4" />
                        DISABLE STEALTH
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        ENABLE STEALTH
                      </>
                    )}
                  </button>
                </div>

                {/* Operative Details */}
                <div className="space-y-4">
                  <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider">
                    Operative Details
                  </h3>
                  <div className="bg-white/[0.02] border border-cyan-500/20 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-cyan-400/60 font-mono">Email:</span>
                      <span className="text-white font-mono">{selectedUser.email}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-cyan-400/60 font-mono">Age Track:</span>
                      <span className="text-white font-mono">{selectedUser.ageTrack}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-cyan-400/60 font-mono">Role:</span>
                      <span className="text-white font-mono">{selectedUser.role}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-cyan-400/60 font-mono">Streak:</span>
                      <span className="text-white font-mono">{selectedUser.progress?.currentStreak || 0} days</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Operative Card Component
function OperativeCard({
  user,
  isPro,
  isBanned,
  isSelected,
  onClick,
}: {
  user: UserData;
  isPro: boolean;
  isBanned: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group text-left transition-all duration-200 ${
        isSelected ? 'ring-2 ring-cyan-400' : ''
      }`}
    >
      {/* Glow Effect */}
      <div
        className={`absolute inset-0 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          isPro
            ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30'
            : isBanned
            ? 'bg-gradient-to-br from-red-500/30 to-orange-500/30'
            : 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
        }`}
      />

      {/* Card Content */}
      <div
        className={`relative bg-white/[0.02] backdrop-blur-xl rounded-xl p-4 border ${
          isPro
            ? 'border-purple-500/30'
            : isBanned
            ? 'border-red-500/30'
            : 'border-cyan-500/20'
        }`}
      >
        {/* Banned Scanlines */}
        {isBanned && (
          <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent bg-[length:100%_4px] animate-[scan_2s_linear_infinite]" />
          </div>
        )}

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              {isPro && <Crown className="w-4 h-4 text-purple-400 flex-shrink-0" />}
              {isBanned && <Ban className="w-4 h-4 text-red-400 flex-shrink-0" />}
              <span className="text-white font-mono font-bold text-sm truncate">
                {user.displayName}
              </span>
            </div>
            {user.isStealth && <EyeOff className="w-4 h-4 text-slate-500 flex-shrink-0" />}
          </div>

          {/* Username */}
          <div className="text-xs text-cyan-400/60 font-mono mb-3 truncate">
            @{user.username}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">{user.progress?.totalXP || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-cyan-400" />
              <span className="text-cyan-400">L{user.progress?.currentLevel || 1}</span>
            </div>
          </div>

          {/* Status Badge */}
          {isBanned && (
            <div className="mt-3 px-2 py-1 bg-red-500/20 border border-red-500/30 rounded text-[10px] font-mono text-red-400 uppercase tracking-wider inline-block">
              SANCTIONED
            </div>
          )}
        </div>

        {/* Click Indicator */}
        <ChevronRight
          className={`absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 transition-all duration-200 ${
            isPro
              ? 'text-purple-400/40 group-hover:text-purple-400'
              : isBanned
              ? 'text-red-400/40 group-hover:text-red-400'
              : 'text-cyan-400/40 group-hover:text-cyan-400'
          } group-hover:translate-x-1`}
        />
      </div>
    </motion.button>
  );
}
