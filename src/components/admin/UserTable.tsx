'use client';

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Edit2, Ban, User, Shield, MoreHorizontal, 
  Eye, EyeOff, Zap, Crown, RotateCcw, X,
  AlertTriangle, CheckCircle, Minus, Plus,
  CreditCard, UserCog, Fingerprint, ShieldAlert,
  Ghost, ChevronUp, Flame, Calendar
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
    longestStreak?: number;
  };
  subscription?: {
    status: string;
  };
  adminOverride?: {
    hasAccess: boolean;
    reason?: string;
    grantedAt?: number;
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
              className="absolute right-0 top-full mt-2 w-64 z-50 rounded-xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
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

const DropdownSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="py-1">
    <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">{title}</div>
    {children}
  </div>
);

const DropdownItem = ({ 
  icon: Icon, 
  label, 
  onClick, 
  variant = "default",
  disabled = false,
}: { 
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string; 
  onClick: () => void;
  variant?: "default" | "danger" | "success" | "warning";
  disabled?: boolean;
}) => {
  const variants = {
    default: "text-slate-300 hover:text-white hover:bg-white/5",
    danger: "text-red-400 hover:text-red-300 hover:bg-red-500/10",
    success: "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10",
    warning: "text-amber-400 hover:text-amber-300 hover:bg-amber-500/10",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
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
  variant = "default",
  size = "md"
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string;
  children: React.ReactNode;
  icon?: React.ComponentType<{ size: number }>;
  variant?: "default" | "danger";
  size?: "sm" | "md" | "lg";
}) => {
  if (!isOpen) return null;

  const iconBg = variant === "danger" 
    ? "bg-red-500/10 border-red-500/20 text-red-400" 
    : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";

  const sizeClass = size === "lg" ? "max-w-2xl" : size === "sm" ? "max-w-sm" : "max-w-md";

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
          className={`w-full ${sizeClass} rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden`}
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
// TAB COMPONENT
// ============================================
const TabButton = ({ 
  active, 
  icon: Icon, 
  label, 
  onClick 
}: { 
  active: boolean; 
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string; 
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
      active 
        ? 'text-indigo-400 border-indigo-500 bg-indigo-500/5' 
        : 'text-slate-400 border-transparent hover:text-white hover:border-white/20'
    }`}
  >
    <Icon size={16} />
    <span>{label}</span>
  </button>
);

// ============================================
// USER ACTIONS DROPDOWN (Enhanced)
// ============================================
const UserActionsDropdown = ({ 
  user, 
  onEditIdentity, 
  onEditXP,
  onEditSubscription,
  onSanction, 
  onToggleStealth,
  onResetProgress,
  onEditRole,
}: { 
  user: UserData;
  onEditIdentity: () => void;
  onEditXP: () => void;
  onEditSubscription: () => void;
  onSanction: () => void;
  onToggleStealth: () => void;
  onResetProgress: () => void;
  onEditRole: () => void;
}) => {
  const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";

  return (
    <DropdownMenu trigger={<MoreHorizontal size={18} />}>
      {/* Identity Section */}
      <DropdownSection title="📝 Identity">
        <DropdownItem 
          icon={Fingerprint} 
          label="Edit Identity" 
          onClick={onEditIdentity}
        />
        <DropdownItem 
          icon={user.role === 'admin' ? User : Shield} 
          label={user.role === 'admin' ? "Demote to Student" : "Promote to Admin"} 
          onClick={onEditRole}
          variant={user.role === 'admin' ? "warning" : "success"}
        />
      </DropdownSection>

      <div className="border-t border-white/5" />

      {/* Neural Economy Section */}
      <DropdownSection title="⚡ Neural Economy">
        <DropdownItem 
          icon={Zap} 
          label="XP Calibration" 
          onClick={onEditXP}
        />
        <DropdownItem 
          icon={RotateCcw} 
          label="Reset Neural Path" 
          onClick={onResetProgress}
          variant="danger"
        />
      </DropdownSection>

      <div className="border-t border-white/5" />

      {/* Subscription Section */}
      <DropdownSection title="💳 Subscription">
        <DropdownItem 
          icon={Crown} 
          label={hasPremium ? "Revoke Premium" : "Grant Premium"} 
          onClick={onEditSubscription}
          variant={hasPremium ? "danger" : "success"}
        />
      </DropdownSection>

      <div className="border-t border-white/5" />

      {/* Security Section */}
      <DropdownSection title="🛡️ Security">
        <DropdownItem 
          icon={user.isStealth ? Eye : Ghost} 
          label={user.isStealth ? "Make Visible" : "Enable Stealth"} 
          onClick={onToggleStealth}
        />
        <DropdownItem 
          icon={Ban} 
          label={user.isBanned ? "Unban User" : "Sanction User"} 
          onClick={onSanction}
          variant={user.isBanned ? "success" : "danger"}
        />
      </DropdownSection>
    </DropdownMenu>
  );
};

// ============================================
// EDIT PROFILE MODAL (with Tabs)
// ============================================
const EditProfileModal = ({ 
  isOpen, 
  onClose, 
  user,
  initialTab = "identity",
}: { 
  isOpen: boolean; 
  onClose: () => void;
  user: UserData | null;
  initialTab?: "identity" | "xp" | "subscription";
}) => {
  const [activeTab, setActiveTab] = useState<"identity" | "xp" | "subscription">(initialTab);
  const [username, setUsername] = useState(user?.username || "");
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [xpAmount, setXpAmount] = useState(0);
  const [isAbsolute, setIsAbsolute] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [premiumReason, setPremiumReason] = useState("");

  const updateUser = useMutation(api.users.updateUserOperational);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setDisplayName(user.displayName);
      setXpAmount(0);
      setIsAbsolute(false);
      setPremiumReason("");
    }
  }, [user]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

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

  const handleTogglePremium = async () => {
    if (!user) return;
    const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";
    setIsLoading(true);
    try {
      await updateUser({
        userId: user._id,
        operation: "subscription",
        data: { 
          isPremium: !hasPremium,
          reason: premiumReason || (hasPremium ? "Admin revoked" : "Admin granted"),
        },
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  if (!user) return null;

  const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Control Panel" icon={UserCog} size="lg">
      {/* Tab Navigation */}
      <div className="flex border-b border-white/5 -mx-6 -mt-6 mb-6 px-6 bg-white/[0.02]">
        <TabButton 
          active={activeTab === "identity"} 
          icon={Fingerprint} 
          label="Core Identity" 
          onClick={() => setActiveTab("identity")} 
        />
        <TabButton 
          active={activeTab === "xp"} 
          icon={Zap} 
          label="Neural Sync (XP)" 
          onClick={() => setActiveTab("xp")} 
        />
        <TabButton 
          active={activeTab === "subscription"} 
          icon={CreditCard} 
          label="Subscription" 
          onClick={() => setActiveTab("subscription")} 
        />
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "identity" && (
          <motion.div
            key="identity"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <User size={14} />
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="username"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <Edit2 size={14} />
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="Display Name"
              />
            </div>

            {/* Current Role Display */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Current Role</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  user.role === 'admin' 
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                    : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                }`}>
                  {user.role}
                </span>
              </div>
            </div>

            <button
              onClick={handleSaveIdentity}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Saving..." : "Update Identity"}
            </button>
          </motion.div>
        )}

        {activeTab === "xp" && (
          <motion.div
            key="xp"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            {/* Current Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
                <Zap className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                <div className="text-xl font-bold text-amber-300">{(user.progress?.totalXP || 0).toLocaleString()}</div>
                <div className="text-xs text-slate-500">Total XP</div>
              </div>
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center">
                <ChevronUp className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                <div className="text-xl font-bold text-indigo-300">{user.progress?.currentLevel || 1}</div>
                <div className="text-xs text-slate-500">Level</div>
              </div>
              <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-center">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                <div className="text-xl font-bold text-orange-300">{user.progress?.currentStreak || 0}</div>
                <div className="text-xs text-slate-500">Streak</div>
              </div>
            </div>

            {/* Mode Toggle */}
            <div className="flex items-center gap-2 p-1 rounded-xl bg-white/5">
              <button
                onClick={() => setIsAbsolute(false)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${!isAbsolute ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Add/Subtract
              </button>
              <button
                onClick={() => setIsAbsolute(true)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${isAbsolute ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Set Absolute
              </button>
            </div>

            {/* XP Input */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setXpAmount(prev => prev - 100)}
                className="p-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all border border-red-500/20"
              >
                <Minus size={24} />
              </button>
              
              <div className="flex-1">
                <input
                  type="number"
                  value={xpAmount}
                  onChange={(e) => setXpAmount(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white text-center font-mono text-2xl focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              
              <button
                onClick={() => setXpAmount(prev => prev + 100)}
                className="p-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all border border-emerald-500/20"
              >
                <Plus size={24} />
              </button>
            </div>

            {/* Quick Buttons */}
            <div className="flex gap-2">
              {[100, 500, 1000, 5000].map((val) => (
                <button
                  key={val}
                  onClick={() => setXpAmount(isAbsolute ? val : xpAmount + val)}
                  className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium transition-colors"
                >
                  {isAbsolute ? '' : '+'}{val}
                </button>
              ))}
            </div>

            <div className="text-center text-sm text-slate-400 py-2 px-4 rounded-lg bg-white/5">
              {isAbsolute 
                ? `Will set XP to ${xpAmount.toLocaleString()}` 
                : `Will ${xpAmount >= 0 ? 'add' : 'subtract'} ${Math.abs(xpAmount).toLocaleString()} XP → ${((user.progress?.totalXP || 0) + xpAmount).toLocaleString()} total`
              }
            </div>

            <button
              onClick={handleSaveXP}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Calibrating..." : "Apply XP Calibration"}
            </button>
          </motion.div>
        )}

        {activeTab === "subscription" && (
          <motion.div
            key="subscription"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            {/* Current Status */}
            <div className={`p-6 rounded-xl border ${hasPremium ? 'bg-amber-500/10 border-amber-500/20' : 'bg-white/5 border-white/10'}`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${hasPremium ? 'bg-amber-500/20' : 'bg-white/10'}`}>
                  <Crown className={`w-8 h-8 ${hasPremium ? 'text-amber-400' : 'text-slate-500'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">
                      {hasPremium ? 'Premium Active' : 'Free Tier'}
                    </span>
                    {user.adminOverride?.hasAccess && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                        ADMIN OVERRIDE
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-slate-400">
                    {user.subscription?.status === 'active' && !user.adminOverride?.hasAccess
                      ? 'Via Stripe subscription'
                      : user.adminOverride?.reason || (hasPremium ? 'Manually granted' : 'No active subscription')
                    }
                  </div>
                  {user.adminOverride?.grantedAt && (
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                      <Calendar size={12} />
                      Granted: {new Date(user.adminOverride.grantedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Override Reason */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Override Reason</label>
              <input
                type="text"
                value={premiumReason}
                onChange={(e) => setPremiumReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder={hasPremium ? "Reason for revocation..." : "Scholarship, Beta tester, Partner..."}
              />
            </div>

            <button
              onClick={handleTogglePremium}
              disabled={isLoading}
              className={`w-full py-3 rounded-xl font-medium transition-colors disabled:opacity-50 ${
                hasPremium 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-amber-500 hover:bg-amber-600 text-white'
              }`}
            >
              {isLoading ? "Processing..." : hasPremium ? "Revoke Premium Access" : "Grant Premium Access"}
            </button>

            <p className="text-xs text-slate-500 text-center">
              Admin overrides take priority over Stripe subscription status and won't be undone by webhooks.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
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
      title={isBanning ? "Security Sanction" : "Remove Sanction"} 
      icon={ShieldAlert}
      variant={isBanning ? "danger" : "default"}
    >
      <div className="space-y-6">
        {isBanning ? (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <AlertTriangle className="text-red-400 mt-0.5 flex-shrink-0" size={20} />
              <div className="text-sm text-slate-300">
                <p className="font-medium text-red-400 mb-1">⚠️ Critical Action</p>
                <p>Banning <span className="font-semibold text-white">{user.displayName}</span> will immediately revoke all platform access. The user will be redirected to a restricted page.</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-300">Ban Reason (Required)</label>
              <textarea
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors resize-none h-28"
                placeholder="Enter detailed reason for the ban..."
              />
              <p className="text-xs text-slate-500">This will be logged and shown to the user.</p>
            </div>

            <button
              onClick={handleBan}
              disabled={isLoading || !banReason.trim()}
              className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "🔨 Execute Ban"}
            </button>
          </>
        ) : (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <CheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0" size={20} />
              <div className="text-sm text-slate-300">
                <p>You are about to restore access for <span className="font-semibold text-white">{user.displayName}</span>.</p>
                <div className="mt-2 p-2 rounded bg-black/20 text-xs text-slate-400">
                  <span className="text-slate-500">Previous ban reason:</span><br />
                  {user.banReason || "Not specified"}
                </div>
              </div>
            </div>

            <button
              onClick={handleBan}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "✓ Unban User"}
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
  const [confirmText, setConfirmText] = useState("");

  const resetProgress = useMutation(api.users.resetUserProgress);

  const handleReset = async () => {
    if (!user || confirmText !== "RESET") return;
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
      title="Reset Neural Path" 
      icon={RotateCcw}
      variant="danger"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <AlertTriangle className="text-red-400 mt-0.5 flex-shrink-0" size={20} />
          <div className="text-sm text-slate-300">
            <p className="font-medium text-red-400 mb-1">⚠️ Destructive Action</p>
            <p>This will permanently delete all game progress for <span className="font-semibold text-white">{user.displayName}</span>.</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3 p-4 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors border border-white/5">
            <input
              type="checkbox"
              checked={resetXP}
              onChange={(e) => setResetXP(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/5 text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <div className="text-sm text-white">Also reset XP to 0</div>
              <div className="text-xs text-slate-500">Current: {(user.progress?.totalXP || 0).toLocaleString()} XP</div>
            </div>
            <Zap className="w-5 h-5 text-amber-500" />
          </label>

          <label className="flex items-center gap-3 p-4 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors border border-white/5">
            <input
              type="checkbox"
              checked={resetStreak}
              onChange={(e) => setResetStreak(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/5 text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <div className="text-sm text-white">Also reset streak to 0</div>
              <div className="text-xs text-slate-500">Current: {user.progress?.currentStreak || 0} days</div>
            </div>
            <Flame className="w-5 h-5 text-orange-500" />
          </label>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">Type RESET to confirm</label>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors font-mono text-center tracking-widest"
            placeholder="RESET"
          />
        </div>

        <button
          onClick={handleReset}
          disabled={isLoading || confirmText !== "RESET"}
          className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors disabled:opacity-50"
        >
          {isLoading ? "Resetting..." : "Execute Neural Reset"}
        </button>
      </div>
    </Modal>
  );
};

// ============================================
// ROLE CHANGE MODAL
// ============================================
const RoleChangeModal = ({ 
  isOpen, 
  onClose, 
  user,
}: { 
  isOpen: boolean; 
  onClose: () => void;
  user: UserData | null;
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const updateUser = useMutation(api.users.updateUserOperational);

  const handleRoleChange = async () => {
    if (!user) return;
    const newRole = user.role === 'admin' ? 'student' : 'admin';
    setIsLoading(true);
    try {
      await updateUser({
        userId: user._id,
        operation: "role",
        data: { role: newRole },
      });
      onClose();
    } catch (error) {
      alert((error as Error).message);
    }
    setIsLoading(false);
  };

  if (!user) return null;

  const isPromoting = user.role !== 'admin';

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isPromoting ? "Promote to Admin" : "Demote to Student"} 
      icon={Shield}
      variant={isPromoting ? "default" : "danger"}
    >
      <div className="space-y-6">
        <div className={`flex items-start gap-3 p-4 rounded-xl border ${
          isPromoting 
            ? 'bg-purple-500/10 border-purple-500/20' 
            : 'bg-amber-500/10 border-amber-500/20'
        }`}>
          {isPromoting ? (
            <Shield className="text-purple-400 mt-0.5 flex-shrink-0" size={20} />
          ) : (
            <AlertTriangle className="text-amber-400 mt-0.5 flex-shrink-0" size={20} />
          )}
          <div className="text-sm text-slate-300">
            {isPromoting ? (
              <p>You are about to grant <span className="font-semibold text-white">{user.displayName}</span> full administrative access to the Iron Vault Command Center.</p>
            ) : (
              <p>You are about to remove administrative privileges from <span className="font-semibold text-white">{user.displayName}</span>.</p>
            )}
          </div>
        </div>

        {isPromoting && (
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
            <div className="text-sm font-medium text-white">Admin privileges include:</div>
            <ul className="text-sm text-slate-400 space-y-1">
              <li className="flex items-center gap-2"><Shield size={14} className="text-purple-400" /> Access to Command Center</li>
              <li className="flex items-center gap-2"><Zap size={14} className="text-amber-400" /> XP & Progress manipulation</li>
              <li className="flex items-center gap-2"><Ban size={14} className="text-red-400" /> User ban/unban authority</li>
              <li className="flex items-center gap-2"><Crown size={14} className="text-amber-400" /> Subscription override</li>
            </ul>
          </div>
        )}

        <button
          onClick={handleRoleChange}
          disabled={isLoading}
          className={`w-full py-3 rounded-xl font-medium transition-colors disabled:opacity-50 ${
            isPromoting 
              ? 'bg-purple-500 hover:bg-purple-600 text-white' 
              : 'bg-amber-500 hover:bg-amber-600 text-white'
          }`}
        >
          {isLoading ? "Processing..." : isPromoting ? "🛡️ Grant Admin Access" : "Demote to Student"}
        </button>
      </div>
    </Modal>
  );
};

// ============================================
// STATUS BADGE COMPONENT
// ============================================
const StatusBadge = ({ type, label }: { type: 'admin' | 'banned' | 'stealth' | 'premium'; label?: string }) => {
  const styles = {
    admin: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    banned: "bg-red-500/20 text-red-400 border-red-500/30",
    stealth: "bg-slate-500/20 text-slate-400 border-slate-500/30",
    premium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  };

  const icons = {
    admin: <Shield size={10} />,
    banned: <Ban size={10} />,
    stealth: <Ghost size={10} />,
    premium: <Crown size={10} />,
  };

  const labels = {
    admin: "ADMIN",
    banned: "BANNED",
    stealth: "STEALTH",
    premium: "PRO",
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${styles[type]}`}>
      {icons[type]}
      {label || labels[type]}
    </span>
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
  const [editModalTab, setEditModalTab] = useState<"identity" | "xp" | "subscription">("identity");
  const [sanctionModalOpen, setSanctionModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);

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

  const openEditModal = (user: UserData, tab: "identity" | "xp" | "subscription") => {
    setSelectedUser(user);
    setEditModalTab(tab);
    setEditModalOpen(true);
  };

  return (
    <div className="w-full">
      {/* Table */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-slate-400 uppercase text-xs tracking-widest">
            <tr>
              <th className="p-4 font-semibold">User</th>
              <th className="p-4 font-semibold">Track</th>
              <th className="p-4 font-semibold">XP / Level</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {displayUsers.length === 0 && users !== undefined && (
              <tr><td colSpan={5} className="p-8 text-center text-slate-500">No users found in neural database.</td></tr>
            )}
            {users === undefined && (
              <tr><td colSpan={5} className="p-8 text-center text-slate-500">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  Loading neural database...
                </div>
              </td></tr>
            )}
            {displayUsers.map((user: UserData) => {
              const hasPremium = user.adminOverride?.hasAccess || user.subscription?.status === "active";
              
              return (
                <motion.tr 
                  key={user._id}
                  whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)" }}
                  className={`border-t border-white/5 group transition-colors ${user.isBanned ? 'opacity-50 bg-red-500/5' : ''}`}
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
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-white truncate">
                            {user.displayName || user.username || "Unknown"}
                          </span>
                          
                          {/* Badges */}
                          {user.role === 'admin' && <StatusBadge type="admin" />}
                          {user.isBanned && <StatusBadge type="banned" />}
                          {user.isStealth && <StatusBadge type="stealth" />}
                          {hasPremium && <StatusBadge type="premium" />}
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
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="font-mono text-amber-300">
                          {(user.progress?.totalXP || 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        Lvl {user.progress?.currentLevel || 1} • 🔥 {user.progress?.currentStreak || 0}
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {/* Status Indicator */}
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          user.isBanned 
                            ? 'bg-red-500' 
                            : hasPremium 
                              ? 'bg-amber-500 animate-pulse' 
                              : 'bg-slate-600'
                        }`} />
                        <span className="text-sm">
                          {user.isBanned ? 'Banned' : hasPremium ? 'Premium' : 'Free'}
                        </span>
                      </div>
                      
                      {/* Stealth Eye Indicator */}
                      {user.isStealth && (
                        <span title="Hidden from leaderboards">
                          <EyeOff className="w-4 h-4 text-slate-500" />
                        </span>
                      )}
                    </div>
                  </td>
                  
                  <td className="p-4 text-right">
                    <UserActionsDropdown
                      user={user}
                      onEditIdentity={() => openEditModal(user, "identity")}
                      onEditXP={() => openEditModal(user, "xp")}
                      onEditSubscription={() => openEditModal(user, "subscription")}
                      onSanction={() => {
                        setSelectedUser(user);
                        setSanctionModalOpen(true);
                      }}
                      onToggleStealth={() => handleToggleStealth(user)}
                      onResetProgress={() => {
                        setSelectedUser(user);
                        setResetModalOpen(true);
                      }}
                      onEditRole={() => {
                        setSelectedUser(user);
                        setRoleModalOpen(true);
                      }}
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
        initialTab={editModalTab}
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

      <RoleChangeModal
        isOpen={roleModalOpen}
        onClose={() => {
          setRoleModalOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />
    </div>
  );
};
