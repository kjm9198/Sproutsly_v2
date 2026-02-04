'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Edit2, Ban, User, Shield, MoreHorizontal, 
  Eye, EyeOff, Zap, Crown, RotateCcw, X,
  AlertTriangle, CheckCircle, Minus, Plus
} from "lucide-react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";

// ============================================
// TYPES
// ============================================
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
  };
}

// ============================================
// DROPDOWN MENU COMPONENT
// ============================================
const DropdownMenu = ({ 
  children, 
  trigger 
}: { 
  children: React.ReactNode; 
  trigger: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all"
      >
        {trigger}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-56 z-50 rounded-xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
            >
              <div onClick={() => setIsOpen(false)}>
                {children}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const DropdownItem = ({ 
  icon: Icon, 
  label, 
  onClick, 
  variant = "default",
  disabled = false,
}: { 
  icon: React.ComponentType<{ size: number }>;
  label: string; 
  onClick: () => void;
  variant?: "default" | "danger" | "success";
  disabled?: boolean;
}) => {
  const variants = {
    default: "text-slate-300 hover:text-white hover:bg-white/5",
    danger: "text-red-400 hover:text-red-300 hover:bg-red-500/10",
    success: "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <Icon size={16} />
      <span>{label}</span>
    </button>
  );
};

// ============================================
// MODAL COMPONENT
// ============================================
const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children,
  icon: Icon,
  variant = "default"
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string;
  children: React.ReactNode;
  icon?: React.ComponentType<{ size: number }>;
  variant?: "default" | "danger";
}) => {
  if (!isOpen) return null;

  const iconBg = variant === "danger" 
    ? "bg-red-500/10 border-red-500/20 text-red-400" 
    : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              {Icon && (
                <div className={`p-2 rounded-lg border ${iconBg}`}>
                  <Icon size={20} />
                </div>
              )}
              <h3 className="text-lg font-semibold text-white">{title}</h3>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-all"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ============================================
// USER ACTIONS ROW
// ============================================
const UserActionsDropdown = ({ 
  user, 
  onEdit, 
  onSanction, 
  onToggleStealth,
  onResetProgress,
  onTogglePremium,
}: { 
  user: UserData;
  onEdit: () => void;
  onSanction: () => void;
  onToggleStealth: () => void;
  onResetProgress: () => void;
  onTogglePremium: () => void;
}) => {
  const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";

  return (
    <DropdownMenu trigger={<MoreHorizontal size={18} />}>
      <div className="py-1">
        <DropdownItem 
          icon={Edit2} 
          label="Edit Profile" 
          onClick={onEdit}
        />
        <DropdownItem 
          icon={Zap} 
          label="Modify XP" 
          onClick={onEdit}
        />
        <div className="border-t border-white/5 my-1" />
        <DropdownItem 
          icon={Crown} 
          label={hasPremium ? "Revoke Premium" : "Grant Premium"} 
          onClick={onTogglePremium}
          variant={hasPremium ? "danger" : "success"}
        />
        <DropdownItem 
          icon={user.isStealth ? Eye : EyeOff} 
          label={user.isStealth ? "Make Visible" : "Hide from Leaderboard"} 
          onClick={onToggleStealth}
        />
        <DropdownItem 
          icon={RotateCcw} 
          label="Reset Progress" 
          onClick={onResetProgress}
          variant="danger"
        />
        <div className="border-t border-white/5 my-1" />
        <DropdownItem 
          icon={Ban} 
          label={user.isBanned ? "Unban User" : "Ban User"} 
          onClick={onSanction}
          variant={user.isBanned ? "success" : "danger"}
        />
      </div>
    </DropdownMenu>
  );
};

// ============================================
// EDIT PROFILE MODAL
// ============================================
const EditProfileModal = ({ 
  isOpen, 
  onClose, 
  user,
}: { 
  isOpen: boolean; 
  onClose: () => void;
  user: UserData | null;
}) => {
  const [username, setUsername] = useState(user?.username || "");
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [xpAmount, setXpAmount] = useState(0);
  const [isAbsolute, setIsAbsolute] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const updateUser = useMutation(api.users.updateUserOperational);

  React.useEffect(() => {
    if (user) {
      setUsername(user.username);
      setDisplayName(user.displayName);
      setXpAmount(0);
      setIsAbsolute(false);
    }
  }, [user]);

  const handleSaveIdentity = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await updateUser({
        userId: user._id,
        operation: "identity",
        data: { username, displayName },
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  const handleSaveXP = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await updateUser({
        userId: user._id,
        operation: "xp",
        data: isAbsolute 
          ? { xpAbsolute: xpAmount } 
          : { xpAmount },
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit User Profile" icon={Edit2}>
      <div className="space-y-6">
        {/* Identity Section */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Identity</h4>
          
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="username"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="Display Name"
            />
          </div>

          <button
            onClick={handleSaveIdentity}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-colors disabled:opacity-50"
          >
            {isLoading ? "Saving..." : "Update Identity"}
          </button>
        </div>

        <div className="border-t border-white/5" />

        {/* XP Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Experience Points</h4>
            <span className="text-sm text-indigo-400 font-mono">
              Current: {user.progress?.totalXP?.toLocaleString() || 0} XP
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAbsolute(false)}
              className={`flex-1 py-2 rounded-lg text-sm transition-colors ${!isAbsolute ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-white/5 text-slate-400'}`}
            >
              Add/Subtract
            </button>
            <button
              onClick={() => setIsAbsolute(true)}
              className={`flex-1 py-2 rounded-lg text-sm transition-colors ${isAbsolute ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-white/5 text-slate-400'}`}
            >
              Set Absolute
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setXpAmount(prev => prev - 100)}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            >
              <Minus size={20} />
            </button>
            
            <div className="flex-1">
              <input
                type="number"
                value={xpAmount}
                onChange={(e) => setXpAmount(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-center font-mono text-lg focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            
            <button
              onClick={() => setXpAmount(prev => prev + 100)}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="text-center text-sm text-slate-500">
            {isAbsolute 
              ? `Will set XP to ${xpAmount.toLocaleString()}` 
              : `Will ${xpAmount >= 0 ? 'add' : 'subtract'} ${Math.abs(xpAmount).toLocaleString()} XP`
            }
          </div>

          <button
            onClick={handleSaveXP}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors disabled:opacity-50"
          >
            {isLoading ? "Updating..." : "Apply XP Change"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ============================================
// SANCTION MODAL
// ============================================
const SanctionModal = ({ 
  isOpen, 
  onClose, 
  user,
}: { 
  isOpen: boolean; 
  onClose: () => void;
  user: UserData | null;
}) => {
  const [banReason, setBanReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const updateUser = useMutation(api.users.updateUserOperational);

  const handleBan = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await updateUser({
        userId: user._id,
        operation: user.isBanned ? "unban" : "ban",
        data: { banReason },
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  if (!user) return null;

  const isBanning = !user.isBanned;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isBanning ? "Ban User" : "Unban User"} 
      icon={isBanning ? Ban : CheckCircle}
      variant={isBanning ? "danger" : "default"}
    >
      <div className="space-y-6">
        {isBanning ? (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <AlertTriangle className="text-red-400 mt-0.5" size={20} />
              <div className="text-sm text-slate-300">
                <p className="font-medium text-red-400 mb-1">Warning: Irreversible Action</p>
                <p>Banning <span className="font-semibold text-white">{user.displayName}</span> will immediately revoke their platform access.</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-300">Ban Reason</label>
              <textarea
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors resize-none h-24"
                placeholder="Enter reason for ban..."
              />
            </div>

            <button
              onClick={handleBan}
              disabled={isLoading || !banReason.trim()}
              className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "Confirm Ban"}
            </button>
          </>
        ) : (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <CheckCircle className="text-emerald-400 mt-0.5" size={20} />
              <div className="text-sm text-slate-300">
                <p>You are about to unban <span className="font-semibold text-white">{user.displayName}</span>.</p>
                <p className="mt-1 text-slate-400">Previous ban reason: {user.banReason || "Not specified"}</p>
              </div>
            </div>

            <button
              onClick={handleBan}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "Unban User"}
            </button>
          </>
        )}
      </div>
    </Modal>
  );
};

// ============================================
// RESET PROGRESS MODAL
// ============================================
const ResetProgressModal = ({ 
  isOpen, 
  onClose, 
  user,
}: { 
  isOpen: boolean; 
  onClose: () => void;
  user: UserData | null;
}) => {
  const [resetXP, setResetXP] = useState(false);
  const [resetStreak, setResetStreak] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const resetProgress = useMutation(api.users.resetUserProgress);

  const handleReset = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await resetProgress({
        userId: user._id,
        resetXP,
        resetStreak,
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  if (!user) return null;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Reset User Progress" 
      icon={RotateCcw}
      variant="danger"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <AlertTriangle className="text-red-400 mt-0.5" size={20} />
          <div className="text-sm text-slate-300">
            <p>This will delete all game progress for <span className="font-semibold text-white">{user.displayName}</span>.</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
            <input
              type="checkbox"
              checked={resetXP}
              onChange={(e) => setResetXP(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
            />
            <div>
              <div className="text-sm text-white">Also reset XP to 0</div>
              <div className="text-xs text-slate-500">Current: {user.progress?.totalXP?.toLocaleString() || 0} XP</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
            <input
              type="checkbox"
              checked={resetStreak}
              onChange={(e) => setResetStreak(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
            />
            <div>
              <div className="text-sm text-white">Also reset streak to 0</div>
              <div className="text-xs text-slate-500">Current: {user.progress?.currentStreak || 0} days</div>
            </div>
          </label>
        </div>

        <button
          onClick={handleReset}
          disabled={isLoading}
          className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors disabled:opacity-50"
        >
          {isLoading ? "Resetting..." : "Reset Progress"}
        </button>
      </div>
    </Modal>
  );
};

// ============================================
// MAIN USER TABLE COMPONENT
// ============================================
export const UserTable = () => {
  const users = useQuery(api.admin.getAllUsers);
  const updateUser = useMutation(api.users.updateUserOperational);
  
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [sanctionModalOpen, setSanctionModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const displayUsers = users || [];

  const handleToggleStealth = async (user: UserData) => {
    try {
      await updateUser({
        userId: user._id,
        operation: "stealth",
        data: { isStealth: !user.isStealth },
      });
    } catch (error) {
      alert((error as Error).message);
    }
  };

  const handleTogglePremium = async (user: UserData) => {
    const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";
    try {
      await updateUser({
        userId: user._id,
        operation: "subscription",
        data: { 
          isPremium: !hasPremium,
          reason: hasPremium ? "Admin revoked" : "Admin granted",
        },
      });
    } catch (error) {
      alert((error as Error).message);
    }
  };

  return (
    <div className="w-full">
      {/* The Glassmorphic Table */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-slate-400 uppercase text-xs tracking-widest">
            <tr>
              <th className="p-4 font-semibold">User</th>
              <th className="p-4 font-semibold">Track</th>
              <th className="p-4 font-semibold">XP</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {displayUsers.length === 0 && users !== undefined && (
              <tr><td colSpan={5} className="p-8 text-center text-slate-500">No users found.</td></tr>
            )}
            {users === undefined && (
              <tr><td colSpan={5} className="p-8 text-center text-slate-500">Loading neural database...</td></tr>
            )}
            {displayUsers.map((user: UserData) => {
              const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";
              
              return (
                <motion.tr 
                  key={user._id}
                  whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)" }}
                  className={`border-t border-white/5 group transition-colors ${user.isBanned ? 'opacity-50' : ''}`}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                        user.role === 'admin' 
                          ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' 
                          : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
                      }`}>
                        {user.role === 'admin' ? <Shield size={20} /> : <User size={20} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white truncate">
                            {user.displayName || user.username || "Unknown"}
                          </span>
                          
                          {/* Badges */}
                          {user.isBanned && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-red-500/20 text-red-400 border border-red-500/30">
                              BANNED
                            </span>
                          )}
                          {user.isStealth && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-500/20 text-slate-400 border border-slate-500/30">
                              HIDDEN
                            </span>
                          )}
                          {hasPremium && (
                            <Crown className="w-4 h-4 text-amber-400" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500 truncate">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      user.ageTrack === 'senior' 
                        ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' 
                        : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                    }`}>
                      {user.ageTrack || 'N/A'}
                    </span>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span className="font-mono text-amber-300">
                        {(user.progress?.totalXP || 0).toLocaleString()}
                      </span>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        user.isBanned 
                          ? 'bg-red-500' 
                          : hasPremium 
                            ? 'bg-emerald-500 animate-pulse' 
                            : 'bg-slate-600'
                      }`} />
                      <span className="text-sm capitalize">
                        {user.isBanned ? 'Banned' : hasPremium ? 'Premium' : 'Free'}
                      </span>
                    </div>
                  </td>
                  
                  <td className="p-4 text-right">
                    <UserActionsDropdown
                      user={user}
                      onEdit={() => {
                        setSelectedUser(user);
                        setEditModalOpen(true);
                      }}
                      onSanction={() => {
                        setSelectedUser(user);
                        setSanctionModalOpen(true);
                      }}
                      onToggleStealth={() => handleToggleStealth(user)}
                      onResetProgress={() => {
                        setSelectedUser(user);
                        setResetModalOpen(true);
                      }}
                      onTogglePremium={() => handleTogglePremium(user)}
                    />
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />

      <SanctionModal
        isOpen={sanctionModalOpen}
        onClose={() => {
          setSanctionModalOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />

      <ResetProgressModal
        isOpen={resetModalOpen}
        onClose={() => {
          setResetModalOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />
    </div>
  );
};
