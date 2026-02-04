"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { UserTable } from "@/components/admin/UserTable";
import { motion } from "framer-motion";
import { Users, Shield, Zap } from "lucide-react";

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminContent />
    </AdminGuard>
  );
}

function AdminContent() {
  const stats = useQuery(api.admin.getSystemStats);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        when: "beforeChildren"
      } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="flex-1 h-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-full bg-slate-950 text-slate-100 p-6 md:p-8 space-y-8 font-sans">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2 mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <Shield className="w-6 h-6 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-200 bg-clip-text text-transparent">
            Command Center
          </h1>
        </div>
        <p className="text-slate-400 max-w-2xl ml-1">
          Overview of platform metrics and user administration controls.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        {stats?.error && (
          <div className="col-span-full p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm">
            ⚠️ {stats.error}
          </div>
        )}
        
        {/* Card 1: Total Users */}
        <motion.div 
          variants={itemVariants}
          className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Total Users</p>
              <h3 className="text-4xl font-bold text-white tracking-tight">
                {stats ? stats.totalStudents : "-"}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 text-indigo-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <span className="text-emerald-400 flex items-center gap-1 font-medium">
              <Zap className="w-3 h-3" /> Live
            </span>
            <span>Updated in real-time</span>
          </div>
        </motion.div>

        {/* Card 2: Active Students */}
        <motion.div 
          variants={itemVariants}
          className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Students</p>
              <h3 className="text-4xl font-bold text-white tracking-tight">
                {stats ? stats.activeStudents : "-"}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
             <div className="h-1.5 w-full bg-slate-800 rounded-full max-w-[100px] overflow-hidden">
               <div className="h-full bg-emerald-500/50 w-[70%]" />
             </div>
             <span>Engagement</span>
          </div>
        </motion.div>

        {/* Card 3: Admins */}
        <motion.div 
          variants={itemVariants}
          className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm relative overflow-hidden group"
        >
           <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Admins</p>
              <h3 className="text-4xl font-bold text-white tracking-tight">
                {stats ? stats.adminCount : "-"}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
          </div>
           <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <span className="text-purple-400 font-medium">System Level</span>
            <span>• Full Access</span>
          </div>
        </motion.div>
      </motion.div>

      {/* User Table Section */}
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.3 }}
      >
        <UserTable />
      </motion.div>

      </div>
    </div>
  );
}
