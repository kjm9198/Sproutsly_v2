"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";
import { Id } from "../../../../convex/_generated/dataModel";
import {
  Crown,
  Sparkles,
  GraduationCap,
  Rocket,
  Code2,
  Terminal,
  Cpu,
  Lock,
  Play,
  Award,
  TrendingUp,
  Search,
  Filter,
  Clock,
  Target,
} from "lucide-react";
import { CircuitMeshBackground } from "@/components/layout/circuit-mesh-background";
import { FloatingHUDHeader } from "@/components/layout/floating-hud-header";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState, useRef } from "react";

type AgeTrack = "junior" | "senior";
type Difficulty = "beginner" | "intermediate" | "advanced";

interface Course {
  _id: Id<"courses">;
  ageTrack: AgeTrack;
  name: { en: string; vi: string; pl: string };
  description: { en: string; vi: string; pl: string };
  icon: string;
  color: string;
  order: number;
  difficulty: Difficulty;
  estimatedHours: number;
  totalLessons: number;
  concepts: string[];
  isPublished: boolean;
}

interface LocalizedCourse extends Omit<Course, "name" | "description"> {
  name: string;
  description: string;
}

interface CourseWithProgress extends LocalizedCourse {
  progress?: {
    status: string;
    lessonsCompleted: number;
    xpEarned: number;
  };
}

// Magnetic Tilt Card Component
const MagneticCard = ({ children, className, isLocked, onClick }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isLocked) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default function CoursesPage() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const router = useRouter();
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState<string>("all");
  
  // Fetch courses from Convex
  const coursesData = useQuery(
    api.subscriptions.getCourses,
    user ? { language: user.interfaceLanguage || "en" } : "skip"
  );

  // Check access separately
  const hasAccess = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true;

  if (userLoading || !coursesData) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <CircuitMeshBackground />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="animate-spin rounded-none h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
          <p className="text-slate-400 text-sm">Loading courses...</p>
        </div>
      </div>
    );
  }

  const courses = coursesData as CourseWithProgress[];
  const ageTrack = user?.ageTrack || "junior";

  // Filter courses by age track and search
  const filteredCourses = courses
    .filter((c: CourseWithProgress) => c.ageTrack === ageTrack)
    .filter((c: CourseWithProgress) => 
      searchQuery === "" || c.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((c: CourseWithProgress) => 
      filterDifficulty === "all" || c.difficulty === filterDifficulty
    );

  // Get icon for course
  const getCourseIcon = (icon: string) => {
    switch(icon) {
      case "code": return Code2;
      case "terminal": return Terminal;
      case "cpu": return Cpu;
      default: return Code2;
    }
  };

  // Find active course (most recent in progress)
  const activeCourse = filteredCourses.find(c => c.progress?.status === "inProgress") || filteredCourses[0];

  return (
    <div className="min-h-screen">
      <CircuitMeshBackground />
      
      <div className="relative z-10 p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <FloatingHUDHeader 
          icon={ageTrack === "junior" ? Rocket : GraduationCap}
          title={ageTrack === "junior" ? "Junior Track (10-13)" : "Senior Track (14-18)"}
          subtitle={ageTrack === "junior"
            ? "Fun, gamified coding adventures"
            : "Professional programming skills"}
        />

        {/* Subscription Banner */}
        {!hasAccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-linear-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-500/20 rounded-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4 ring-1 ring-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-pink-500 rounded-sm flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-black tracking-tight">Unlock All Courses</h3>
                <p className="text-slate-300 text-sm">Get unlimited access to every track</p>
              </div>
            </div>
            <motion.button
              onClick={() => router.push("/subscribe")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-linear-to-r from-purple-500 to-pink-600 text-white rounded-sm font-bold flex items-center gap-2 shadow-lg shadow-purple-500/30"
            >
              <Sparkles className="w-4 h-4" /> Upgrade Now
            </motion.button>
          </motion.div>
        )}

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-sm p-4 flex flex-col sm:flex-row gap-4 ring-1 ring-white/10"
        >
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
          
          {/* Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {/* Hero Card - Active Course */}
          {activeCourse && (
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
              }}
              className="md:col-span-2 md:row-span-2"
            >
              <MagneticCard
                isLocked={!hasAccess && !activeCourse.progress}
                onClick={() => !(!hasAccess && !activeCourse.progress) && router.push(`/courses/${activeCourse._id}`)}
                className={`relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-sm p-8 cursor-pointer overflow-hidden ring-1 ring-white/10 ${
                  !hasAccess && !activeCourse.progress ? 'grayscale' : ''
                }`}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Lock overlay */}
                {!hasAccess && !activeCourse.progress && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-10">
                    <div className="text-center">
                      <Lock className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-300 font-bold">Locked</p>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="relative z-[1] h-full flex flex-col">
                  {/* Icon */}
                  <div className="w-20 h-20 bg-linear-to-br from-indigo-500 to-purple-600 rounded-sm flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/30">
                    {(() => {
                      const Icon = getCourseIcon(activeCourse.icon);
                      return <Icon className="w-10 h-10 text-white" />;
                    })()}
                  </div>

                  {/* Title & Description */}
                  <h2 className="text-3xl font-black text-white mb-3 tracking-tight">{activeCourse.name}</h2>
                  <p className="text-slate-300 text-base mb-6 line-clamp-2">{activeCourse.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/5 rounded-sm p-3 border border-white/10">
                      <Clock className="w-4 h-4 text-indigo-400 mb-1" />
                      <p className="text-sm text-slate-400">Duration</p>
                      <p className="text-white font-bold">{activeCourse.estimatedHours}h</p>
                    </div>
                    <div className="bg-white/5 rounded-sm p-3 border border-white/10">
                      <Target className="w-4 h-4 text-purple-400 mb-1" />
                      <p className="text-sm text-slate-400">Lessons</p>
                      <p className="text-white font-bold">{activeCourse.totalLessons}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {activeCourse.progress && (
                    <div className="mb-6">
                      <div className="flex justify-between text-base mb-2">
                        <span className="text-slate-400">Progress</span>
                        <span className="text-white font-bold">
                          {Math.round((activeCourse.progress.lessonsCompleted / activeCourse.totalLessons) * 100)}%
                        </span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-none overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(activeCourse.progress.lessonsCompleted / activeCourse.totalLessons) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-linear-to-r from-indigo-500 to-purple-600 rounded-none shadow-lg shadow-indigo-500/50"
                        />
                      </div>
                    </div>
                  )}

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-auto w-full py-4 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30"
                  >
                    <Play className="w-5 h-5" />
                    {activeCourse.progress ? "Continue Learning" : "Start Course"}
                  </motion.button>

                  {/* Mastered Badge */}
                  {activeCourse.progress?.status === "completed" && (
                    <div className="absolute top-4 right-4 bg-linear-to-r from-indigo-500 to-purple-600 px-3 py-1 rounded-sm flex items-center gap-1 shadow-lg">
                      <Award className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-bold">Mastered</span>
                    </div>
                  )}
                </div>
              </MagneticCard>
            </motion.div>
          )}

          {/* Secondary Course Cards */}
          {filteredCourses
            .filter(c => c._id !== activeCourse?._id)
            .map((course, index) => (
              <motion.div
                key={course._id}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <MagneticCard
                  isLocked={!hasAccess && !course.progress}
                  onClick={() => !(!hasAccess && !course.progress) && router.push(`/courses/${course._id}`)}
                  className={`relative h-full min-h-[280px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-sm p-6 cursor-pointer overflow-hidden ring-1 ring-white/10 group ${
                    !hasAccess && !course.progress ? 'grayscale' : ''
                  }`}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Lock overlay */}
                  {!hasAccess && !course.progress && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-10">
                      <Lock className="w-8 h-8 text-slate-400" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="relative z-[1] h-full flex flex-col">
                    {/* Icon */}
                    <div className="w-14 h-14 bg-linear-to-br from-indigo-500 to-purple-600 rounded-sm flex items-center justify-center mb-4 shadow-xl shadow-indigo-500/20">
                      {(() => {
                        const Icon = getCourseIcon(course.icon);
                        return <Icon className="w-7 h-7 text-white" />;
                      })()}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-white mb-2 tracking-tight line-clamp-1">{course.name}</h3>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {course.difficulty}
                      </span>
                      <span>{course.totalLessons} lessons</span>
                    </div>

                    {/* Progress Bar (if in progress) */}
                    {course.progress && course.progress.lessonsCompleted > 0 && (
                      <div className="mt-auto">
                        <div className="h-2 bg-white/10 rounded-none overflow-hidden mb-2">
                          <div 
                            className="h-full bg-linear-to-r from-indigo-500 to-purple-600 rounded-none"
                            style={{ width: `${(course.progress.lessonsCompleted / course.totalLessons) * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-400">
                          {course.progress.lessonsCompleted}/{course.totalLessons} completed
                        </p>
                      </div>
                    )}

                    {/* Mastered Badge */}
                    {course.progress?.status === "completed" && (
                      <div className="absolute top-4 right-4 w-8 h-8 bg-linear-to-r from-indigo-500 to-purple-600 rounded-sm flex items-center justify-center shadow-lg">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                </MagneticCard>
              </motion.div>
            ))}
        </motion.div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-sm p-12 text-center ring-1 ring-white/10"
          >
            <Code2 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">No courses found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
