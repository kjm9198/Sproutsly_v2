// ============================================
// Internationalization (i18n) System
// Centralized translations for the learning platform
// ============================================

export type Locale = 'en' | 'vi' | 'pl';

export interface Translations {
  // Common UI elements
  common: {
    welcome: string;
    welcomeBack: string;
    loading: string;
    error: string;
    success: string;
    save: string;
    cancel: string;
    confirm: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    previous: string;
    submit: string;
    close: string;
    search: string;
    filter: string;
    sortBy: string;
    viewAll: string;
    seeMore: string;
    seeLess: string;
    more: string;
    of: string;
  };
  
  // Navigation
  nav: {
    dashboard: string;
    classes: string;
    game: string;
    achievements: string;
    dojoClasses: string;
    teacher: string;
    profile: string;
    settings: string;
    signOut: string;
    learningTrack: string;
    interfaceLanguage: string;
  };

  // Auth
  auth: {
    back: string;
    backToHome: string;
    welcome: string;
    agent: string;
    subtitle: string;
    features: {
      levels: string;
      levelsDesc: string;
      feedback: string;
      feedbackDesc: string;
      progress: string;
      progressDesc: string;
    };
    signIn: string;
    secure: string;
  };
  
  // Dashboard/Learn page
  dashboard: {
    title: string;
    subtitle: string;
    continueLesson: string;
    startLesson: string;
    yourProgress: string;
    recentActivity: string;
    streak: string;
    streakDays: string;
    dayStreak: string;
    totalXP: string;
    level: string;
    lessonsCompleted: string;
    classesCompleted: string;
    xpToNextLevel: string;
    keepItUp: string;
    startYourStreak: string;
    readyToContinue: string;
    startLearning: string;
    experiencePoints: string;
    yourLearningPath: string;
    viewAll: string;
    notStarted: string;
    completed: string;
    inProgress: string;
    lessons: string;
    noClassesAvailable: string;
    weeklyActivity: string;
    weeklyActivityDesc: string;
    successScore: string;
    overallProgress: string;
    amazingWork: string;
    keepGoing: string;
    practiceMore: string;
    dailyTip: string;
    dailyTipContent: string;
    quickActions: string;
    xpToNext: string;
    leaderboard: string;
    topPlayers: string;
    rank: string;
    player: string;
    you: string;
    viewAllLeaderboard: string;
  };

  // Leaderboard
  leaderboard: {
    title: string;
    subtitle: string;
    globalRankings: string;
    rank: string;
    player: string;
    level: string;
    xp: string;
    streak: string;
    achievements: string;
    completedLessons: string;
    joinDate: string;
    status: string;
    online: string;
    offline: string;
    youAreHere: string;
    topPerformers: string;
    risingStars: string;
    allPlayers: string;
    searchPlayers: string;
    filterBy: string;
    sortByXP: string;
    sortByLevel: string;
    sortByStreak: string;
    noPlayersFound: string;
    totalPlayers: string;
    activeToday: string;
  };
  
  // Lessons
  lessons: {
    chapter: string;
    lesson: string;
    quiz: string;
    exercise: string;
    theory: string;
    practice: string;
    vocabulary: string;
    grammar: string;
    reading: string;
    writing: string;
    listening: string;
    speaking: string;
    checkAnswer: string;
    showHint: string;
    tryAgain: string;
    correct: string;
    incorrect: string;
    completed: string;
    inProgress: string;
    locked: string;
    available: string;
    xpEarned: string;
    starsEarned: string;
    perfectScore: string;
    goodJob: string;
    keepPracticing: string;
    questionOf: string;
    score: string;
    timeSpent: string;
    minutes: string;
  };
  
  // Classes
  classes: {
    title: string;
    allClasses: string;
    myClasses: string;
    classProgress: string;
    lessonsCount: string;
    estimatedTime: string;
    xpReward: string;
    startClass: string;
    continueClass: string;
    reviewClass: string;
    classCompleted: string;
    starsNeeded: string;
  };
  
  // Achievements & Profile
  achievements: {
    title: string;
    totalStars: string;
    badges: string;
    recentAchievements: string;
    allAchievements: string;
    unlocked: string;
    locked: string;
    progress: string;
    viewAll: string;
    backToProfile: string;
    // Individual achievements
    firstStar: { name: string; description: string; requirement: string };
    starCollector: { name: string; description: string; requirement: string };
    starMaster: { name: string; description: string; requirement: string };
    starLegend: { name: string; description: string; requirement: string };
    starChampion: { name: string; description: string; requirement: string };
    firstSteps: { name: string; description: string; requirement: string };
    gettingStarted: { name: string; description: string; requirement: string };
    onARoll: { name: string; description: string; requirement: string };
    levelMaster: { name: string; description: string; requirement: string };
    efficiencyExpert: { name: string; description: string; requirement: string };
    optimizationPro: { name: string; description: string; requirement: string };
    perfectScore: { name: string; description: string; requirement: string };
  };
  
  // Profile page
  profile: {
    title: string;
    myProfile: string;
    joined: string;
    continueLearning: string;
    experiencePoints: string;
    advancement: string;
    lessonsLabel: string;
    completed: string;
    time: string;
    currentStreak: string;
    days: string;
    keepItUp: string;
    completeToStart: string;
    averageScore: string;
    outstandingScore: string;
    completeQuizzes: string;
    badges: string;
    moreBadges: string;
    keepPracticing: string;
    detailedStats: string;
    exercisesCompleted: string;
    successRate: string;
    totalTimeInvested: string;
    loadingProfile: string;
  };
  
  // Settings
  settings: {
    title: string;
    account: string;
    preferences: string;
    notifications: string;
    language: string;
    interfaceLanguage: string;
    learningLanguage: string;
    theme: string;
    darkMode: string;
    lightMode: string;
    systemMode: string;
    dailyGoal: string;
    scanlineEffect: string;
    reducedMotion: string;
    focusMode: string;
  };
  
  // Dojo Classes
  dojo: {
    title: string;
    joinClass: string;
    createClass: string;
    classCode: string;
    enterCode: string;
    students: string;
    teacher: string;
    points: string;
    leaderboard: string;
    awardPoints: string;
  };
  
  // Errors
  errors: {
    notFound: string;
    unauthorized: string;
    serverError: string;
    networkError: string;
    invalidInput: string;
    tryAgainLater: string;
  };
  
  // Subscribe/Pricing page
  subscribe: {
    pro: string;
    unlockPotential: string;
    unlimitedAccess: string;
    allCourses: string;
    allCoursesDesc: string;
    pythonChallenges: string;
    pythonChallengesDesc: string;
    unlimitedProgress: string;
    unlimitedProgressDesc: string;
    newContent: string;
    newContentDesc: string;
    lifetimeUpdates: string;
    lifetimeUpdatesDesc: string;
    fullAccess: string;
    perMonth: string;
    contactToStart: string;
    howToSubscribe: string;
    contactInfo: string;
    contactForAccess: string;
    youHaveAccess: string;
    enjoyUnlimited: string;
    goToCourses: string;
    securePayment: string;
    secureInfo: string;
  };
  
  // Courses page
  courses: {
    title: string;
    juniorTrack: string;
    seniorTrack: string;
    ages: string;
    unlockAll: string;
    start: string;
    continue: string;
    completed: string;
    locked: string;
    lessons: string;
  };
  
  // Admin page
  admin: {
    title: string;
    userManagement: string;
    grantAccess: string;
    revokeAccess: string;
    email: string;
    status: string;
    actions: string;
    searchUsers: string;
    noUsers: string;
    accessGranted: string;
    accessRevoked: string;
  };

  // Missions
  missions: {
    title: string;
    subtitle: string;
    welcome: string;
    back: string;
    tracks: {
      title: string;
      subtitle: string;
      python: {
        title: string;
        desc: string;
      };
      sql: {
        title: string;
        desc: string;
      };
    };
    status: {
      completed: string;
      briefing: string;
      logicMap: string;
      liveOutput: string;
    };
    career: {
      unlock: string;
      continue: string;
      pythonBadge: string;
      sqlBadge: string;
    };
  };

  // Command Center (Dashboard)
  commandCenter: {
    title: string;
    systemsOnline: string;
    xp: string;
    streak: string;
    stars: string;
    rank: string;
    neuralSync: string;
    statusReport: string;
    overall: string;
    sectorAlpha: string;
    sectorBeta: string;
    sectorGamma: string;
    sectorDelta: string;
    active: string;
    inProgress: string;
    locked: string;
    lessons: string;
    time: string;
    gameHub: string;
    missionHub: string;
    simulationActive: string;
    protocolPending: string;
    levelsCleared: string;
    bestTime: string;
    highScore: string;
    activeMission: string;
    xpReward: string;
    difficulty: string;
    enterSimulation: string;
    accessProtocols: string;
    priorityTask: string;
    nextObjective: string;
    initialize: string;
    estTime: string;
    loading: string;
  };

  // Sidebar navigation
  sidebar: {
    operations: string;
    commandCenter: string;
    missionHub: string;
    gameHub: string;
    playground: string;
    typewriter: string;
    profile: string;
    neuralData: string;
    archives: string;
    skillMatrix: string;
    neuralNetwork: string;
    system: string;
    settings: string;
    adminConsole: string;
    disconnect: string;
    sectorProgress: string;
  };
}

// English translations (default)
export const en: Translations = {
  common: {
    welcome: 'Welcome',
    welcomeBack: 'Welcome back',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    close: 'Close',
    search: 'Search',
    filter: 'Filter',
    sortBy: 'Sort by',
    viewAll: 'View all',
    seeMore: 'See more',
    seeLess: 'See less',
    more: 'More',
    of: 'of',
  },
  nav: {
    dashboard: 'Dashboard',
    classes: 'Classes',
    game: 'Game',
    profile: 'Profile',
    achievements: 'Achievements',
    dojoClasses: 'Dojo Classes',
    teacher: 'Teacher',
    settings: 'Settings',
    signOut: 'Sign out',
    learningTrack: 'Learning Track',
    interfaceLanguage: 'Language',
  },
  auth: {
    back: "Back",
    backToHome: "Back to Home",
    welcome: "Welcome Back",
    agent: "Agent",
    subtitle: "Your neural path awaits. Sign in to continue your mission and unlock the next levels.",
    features: {
      levels: "80+ Levels",
      levelsDesc: "Python, SQL, Data Engineering",
      feedback: "Instant Feedback",
      feedbackDesc: "Real-time Code Verification",
      progress: "Your Progress",
      progressDesc: "Securely Saved in Cloud"
    },
    signIn: "Sign In",
    secure: "Secure Auth"
  },
  dashboard: {
    title: 'Learn',
    subtitle: 'Continue your learning journey',
    continueLesson: 'Continue',
    startLesson: 'Start',
    yourProgress: 'Your Progress',
    recentActivity: 'Recent Activity',
    streak: 'Streak',
    streakDays: 'days',
    dayStreak: 'day streak',
    totalXP: 'Total XP',
    level: 'Level',
    lessonsCompleted: 'Lessons completed',
    classesCompleted: 'Classes completed',
    xpToNextLevel: 'XP to next level',
    keepItUp: 'Keep it up!',
    startYourStreak: 'Start your streak today!',
    readyToContinue: 'Ready to continue your coding adventure?',
    startLearning: 'Start Learning',
    experiencePoints: 'Experience points',
    yourLearningPath: 'Your Learning Path',
    viewAll: 'View All',
    notStarted: 'Not Started',
    completed: 'Completed',
    inProgress: 'In Progress',
    lessons: 'lessons',
    noClassesAvailable: 'No classes available yet',
    weeklyActivity: 'Weekly Activity',
    weeklyActivityDesc: 'Your learning progress this week',
    successScore: 'Success Score',
    overallProgress: 'Your overall progress',
    amazingWork: 'Amazing work! 🎉',
    keepGoing: 'Keep going! 💪',
    practiceMore: "Let's practice more! 🌱",
    dailyTip: 'Daily Tip',
    dailyTipContent: '💡 Practice makes perfect! Try to complete at least one lesson every day to build a strong streak.',
    quickActions: 'Quick Actions',
    xpToNext: '/ 1000 XP to next',
    leaderboard: 'Leaderboard',
    topPlayers: 'Top Players',
    rank: 'Rank',
    player: 'Player',
    you: 'You',
    viewAllLeaderboard: 'View All Players',
  },
  leaderboard: {
    title: 'Global Leaderboard',
    subtitle: 'Top coding warriors from around the world',
    globalRankings: 'Global Rankings',
    rank: 'Rank',
    player: 'Player',
    level: 'Level',
    xp: 'XP',
    streak: 'Streak',
    achievements: 'Achievements',
    completedLessons: 'Completed',
    joinDate: 'Joined',
    status: 'Status',
    online: 'Online',
    offline: 'Offline',
    youAreHere: "You're here!",
    topPerformers: 'Top Performers',
    risingStars: 'Rising Stars',
    allPlayers: 'All Players',
    searchPlayers: 'Search players...',
    filterBy: 'Filter by',
    sortByXP: 'Sort by XP',
    sortByLevel: 'Sort by Level',
    sortByStreak: 'Sort by Streak',
    noPlayersFound: 'No players found',
    totalPlayers: 'Total Players',
    activeToday: 'Active Today',
  },
  lessons: {
    chapter: 'Chapter',
    lesson: 'Lesson',
    quiz: 'Quiz',
    exercise: 'Exercise',
    theory: 'Theory',
    practice: 'Practice',
    vocabulary: 'Vocabulary',
    grammar: 'Grammar',
    reading: 'Reading',
    writing: 'Writing',
    listening: 'Listening',
    speaking: 'Speaking',
    checkAnswer: 'Check Answer',
    showHint: 'Show Hint',
    tryAgain: 'Try Again',
    correct: 'Correct!',
    incorrect: 'Incorrect',
    completed: 'Completed',
    inProgress: 'In Progress',
    locked: 'Locked',
    available: 'Available',
    xpEarned: 'XP Earned',
    starsEarned: 'Stars Earned',
    perfectScore: 'Perfect Score!',
    goodJob: 'Good job!',
    keepPracticing: 'Keep practicing!',
    questionOf: 'Question {current} of {total}',
    score: 'Score',
    timeSpent: 'Time spent',
    minutes: 'minutes',
  },
  classes: {
    title: 'Classes',
    allClasses: 'All Classes',
    myClasses: 'My Classes',
    classProgress: 'Class Progress',
    lessonsCount: '{count} lessons',
    estimatedTime: '{minutes} min',
    xpReward: '{xp} XP',
    startClass: 'Start Class',
    continueClass: 'Continue',
    reviewClass: 'Review',
    classCompleted: 'Class Completed!',
    starsNeeded: '{stars} stars needed',
  },
  achievements: {
    title: 'Achievements',
    totalStars: 'Total Stars',
    badges: 'Badges',
    recentAchievements: 'Recent Achievements',
    allAchievements: 'All Achievements',
    unlocked: 'Unlocked',
    locked: 'Locked',
    progress: 'Progress',
    viewAll: 'View All',
    backToProfile: 'Back to Profile',
    firstStar: { name: 'First Star', description: 'Earn your first star', requirement: 'Complete any level with 1 star' },
    starCollector: { name: 'Star Collector', description: 'Collect 10 stars', requirement: 'Earn 10 stars total' },
    starMaster: { name: 'Star Master', description: 'Collect 25 stars', requirement: 'Earn 25 stars total' },
    starLegend: { name: 'Star Legend', description: 'Collect 50 stars', requirement: 'Earn 50 stars total' },
    starChampion: { name: 'Star Champion', description: 'Collect 100 stars', requirement: 'Earn 100 stars total' },
    firstSteps: { name: 'First Steps', description: 'Complete your first level', requirement: 'Complete 1 level' },
    gettingStarted: { name: 'Getting Started', description: 'Complete 5 levels', requirement: 'Complete 5 levels total' },
    onARoll: { name: 'On a Roll', description: 'Complete 10 levels', requirement: 'Complete 10 levels total' },
    levelMaster: { name: 'Level Master', description: 'Complete 25 levels', requirement: 'Complete 25 levels total' },
    efficiencyExpert: { name: 'Efficiency Expert', description: 'Complete a level with optimal moves', requirement: 'Beat a level in minimum moves' },
    optimizationPro: { name: 'Optimization Pro', description: 'Complete 5 levels with optimal moves', requirement: 'Get optimal on 5 levels' },
    perfectScore: { name: 'Perfect Score', description: 'Get 3 stars with optimal moves', requirement: '3★ + Optimal on 1 level' },
  },
  profile: {
    title: 'Profile',
    myProfile: 'My Profile',
    joined: 'Joined',
    continueLearning: 'Continue Learning',
    experiencePoints: 'Experience Points',
    advancement: 'Advancement',
    lessonsLabel: 'Lessons',
    completed: 'Completed',
    time: 'Time',
    currentStreak: 'Current Streak',
    days: 'days',
    keepItUp: 'Keep it up! Log in tomorrow to extend your streak.',
    completeToStart: 'Complete a lesson to start your streak!',
    averageScore: 'Average Score',
    outstandingScore: 'Outstanding! Keep practicing to improve further.',
    completeQuizzes: 'Complete quizzes to see your score',
    badges: 'Badges',
    moreBadges: 'More badges to earn',
    keepPracticing: 'Keep practicing',
    detailedStats: 'Detailed Statistics',
    exercisesCompleted: 'Exercises Completed',
    successRate: 'Success Rate',
    totalTimeInvested: 'Total Time Invested',
    loadingProfile: 'Loading your profile...',
  },
  settings: {
    title: 'Settings',
    account: 'Account',
    preferences: 'Preferences',
    notifications: 'Notifications',
    language: 'Language',
    interfaceLanguage: 'Interface Language',
    learningLanguage: 'Learning Language',
    theme: 'Theme',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    systemMode: 'System',
    dailyGoal: 'Daily Goal',
    scanlineEffect: 'Scanline Effect',
    reducedMotion: 'Reduced Motion',
    focusMode: 'Focus Mode',
  },
  dojo: {
    title: 'Dojo Classes',
    joinClass: 'Join Class',
    createClass: 'Create Class',
    classCode: 'Class Code',
    enterCode: 'Enter class code',
    students: 'Students',
    teacher: 'Teacher',
    points: 'Points',
    leaderboard: 'Leaderboard',
    awardPoints: 'Award Points',
  },
  errors: {
    notFound: 'Page not found',
    unauthorized: 'You are not authorized to view this page',
    serverError: 'Something went wrong',
    networkError: 'Network error. Please check your connection.',
    invalidInput: 'Invalid input',
    tryAgainLater: 'Please try again later',
  },
  subscribe: {
    pro: 'Sproutsly Pro',
    unlockPotential: 'Unlock Your Full Potential',
    unlimitedAccess: 'Get unlimited access to all courses, challenges, and new content.',
    allCourses: 'All Courses',
    allCoursesDesc: 'Access every course in Junior & Senior tracks',
    pythonChallenges: 'Python Challenges',
    pythonChallengesDesc: 'Interactive robot coding exercises',
    unlimitedProgress: 'Unlimited Progress',
    unlimitedProgressDesc: 'Learn at your own pace, no limits',
    newContent: 'New Content',
    newContentDesc: 'Get access to new courses as they are released',
    lifetimeUpdates: 'Lifetime Updates',
    lifetimeUpdatesDesc: 'Once unlocked, enjoy continuous improvements',
    fullAccess: 'Full Access',
    perMonth: '/month',
    contactToStart: 'Contact to get started',
    howToSubscribe: 'How to Subscribe',
    contactInfo: 'Contact us to arrange payment and get your account unlocked within 24 hours.',
    contactForAccess: 'Contact for Access',
    youHaveAccess: 'You have full access!',
    enjoyUnlimited: 'Enjoy unlimited access to all courses. Happy learning!',
    goToCourses: 'Go to Courses',
    securePayment: 'Secure Payment',
    secureInfo: 'Your access is activated instantly after confirmation.',
  },
  courses: {
    title: 'Courses',
    juniorTrack: 'Junior Track',
    seniorTrack: 'Senior Track',
    ages: 'Ages',
    unlockAll: 'Unlock All Courses',
    start: 'Start',
    continue: 'Continue',
    completed: 'Completed',
    locked: 'Locked',
    lessons: 'lessons',
  },
  admin: {
    title: 'Admin Dashboard',
    userManagement: 'User Management',
    grantAccess: 'Grant Access',
    revokeAccess: 'Revoke Access',
    email: 'Email',
    status: 'Status',
    actions: 'Actions',
    searchUsers: 'Search users...',
    noUsers: 'No users found',
    accessGranted: 'Access granted successfully',
    accessRevoked: 'Access revoked successfully',
  },
  missions: {
    title: "Mission Academy",
    subtitle: "Master the tools of a modern data operative.",
    welcome: "Welcome to the Academy!",
    back: "Back to Tracks",
    tracks: {
      title: "Choose Your Career Path",
      subtitle: "Every agent specializes. Will you build logic (Python) or master data (SQL)?",
      python: {
        title: "Python Developer",
        desc: "Master the language of logic. Build scripts, automate tasks, and create AI agents.",
      },
      sql: {
        title: "Data Detective",
        desc: "Master the language of data. Uncover secrets hidden in massive databases.",
      },
    },
    status: {
      completed: "Completed",
      briefing: "Briefing",
      logicMap: "Logic Map",
      liveOutput: "Live Output",
    },
    career: {
      unlock: "Career Path Unlocked!",
      continue: "Continue Mission",
      pythonBadge: "Rocket Architect",
      sqlBadge: "Data Detective"
    }
  },
  commandCenter: {
    title: "Command Center",
    systemsOnline: "Systems Online",
    xp: "XP",
    streak: "Streak",
    stars: "Stars",
    rank: "Rank",
    neuralSync: "Neural_Sync",
    statusReport: "Status Report",
    overall: "Overall",
    sectorAlpha: "Sector Alpha",
    sectorBeta: "Sector Beta",
    sectorGamma: "Sector Gamma",
    sectorDelta: "Sector Delta",
    active: "Active",
    inProgress: "In Progress",
    locked: "Locked",
    lessons: "Lessons",
    time: "Time",
    gameHub: "Game Hub",
    missionHub: "Mission Hub",
    simulationActive: "Simulation_Active",
    protocolPending: "Protocol_Pending",
    levelsCleared: "Levels Cleared",
    bestTime: "Best Time",
    highScore: "High Score",
    activeMission: "Active Mission",
    xpReward: "XP Reward",
    difficulty: "Difficulty",
    enterSimulation: "Enter Simulation",
    accessProtocols: "Access Protocols",
    priorityTask: "Priority_Task",
    nextObjective: "Next Objective",
    initialize: "Initialize",
    estTime: "Est.",
    loading: "Initializing Command Center...",
  },
  sidebar: {
    operations: "Operations",
    commandCenter: "Command Center",
    missionHub: "Mission Hub",
    gameHub: "Game Hub",
    playground: "Playground",
    typewriter: "Typewriter",
    profile: "Profile",
    neuralData: "Neural Data",
    archives: "Archives",
    skillMatrix: "Skill Matrix",
    neuralNetwork: "Neural Network",
    system: "System",
    settings: "Settings",
    adminConsole: "Admin Console",
    disconnect: "Disconnect",
    sectorProgress: "Sector Alpha",
  },
};

// Vietnamese translations
export const vi: Translations = {
  common: {
    welcome: 'Chào mừng',
    welcomeBack: 'Chào mừng trở lại',
    loading: 'Đang tải...',
    error: 'Lỗi',
    success: 'Thành công',
    save: 'Lưu',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    delete: 'Xóa',
    edit: 'Chỉnh sửa',
    back: 'Quay lại',
    next: 'Tiếp theo',
    previous: 'Trước đó',
    submit: 'Gửi',
    close: 'Đóng',
    search: 'Tìm kiếm',
    filter: 'Lọc',
    sortBy: 'Sắp xếp theo',
    viewAll: 'Xem tất cả',
    seeMore: 'Xem thêm',
    seeLess: 'Thu gọn',
    more: 'Thêm',
    of: 'của',
  },
  nav: {
    dashboard: 'Bảng điều khiển',
    classes: 'Lớp học',
    game: 'Trò chơi',
    achievements: 'Thành tích',
    dojoClasses: 'Lớp Dojo',
    teacher: 'Giáo viên',
    profile: 'Hồ sơ',
    settings: 'Cài đặt',
    signOut: 'Đăng xuất',
    learningTrack: 'Lộ trình học',
    interfaceLanguage: 'Ngôn ngữ',
  },
  auth: {
    back: "Quay Lại",
    backToHome: "Quay lại trang chủ",
    welcome: "Chào mừng Trở lại",
    agent: "Đặc vụ",
    subtitle: "Con đường thần kinh của bạn đang chờ. Đăng nhập để tiếp tục nhiệm vụ và mở khóa cấp độ tiếp theo.",
    features: {
      levels: "80+ Cấp độ",
      levelsDesc: "Python, SQL, Kỹ thuật Dữ liệu",
      feedback: "Phản hồi Tức thì",
      feedbackDesc: "Kiểm tra mã trong thời gian thực",
      progress: "Tiến độ của Bạn",
      progressDesc: "Lưu trữ an toàn trên đám mây"
    },
    signIn: "Đăng nhập",
    secure: "Xác thực An toàn"
  },
  dashboard: {
    title: 'Học',
    subtitle: 'Tiếp tục hành trình học tập của bạn',
    continueLesson: 'Tiếp tục',
    startLesson: 'Bắt đầu',
    yourProgress: 'Tiến độ của bạn',
    recentActivity: 'Hoạt động gần đây',
    streak: 'Chuỗi ngày',
    streakDays: 'ngày',
    dayStreak: 'chuỗi ngày',
    totalXP: 'Tổng XP',
    level: 'Cấp độ',
    lessonsCompleted: 'Bài học đã hoàn thành',
    classesCompleted: 'Lớp đã hoàn thành',
    xpToNextLevel: 'XP đến cấp tiếp theo',
    keepItUp: 'Tiếp tục phát huy!',
    startYourStreak: 'Bắt đầu chuỗi ngày hôm nay!',
    readyToContinue: 'Sẵn sàng tiếp tục cuộc phiêu lưu lập trình của bạn?',
    startLearning: 'Bắt Đầu Học',
    experiencePoints: 'Điểm kinh nghiệm',
    yourLearningPath: 'Lộ Trình Học Của Bạn',
    viewAll: 'Xem Tất Cả',
    notStarted: 'Chưa Bắt Đầu',
    completed: 'Hoàn Thành',
    inProgress: 'Đang Học',
    lessons: 'bài học',
    noClassesAvailable: 'Chưa có lớp học nào',
    weeklyActivity: 'Hoạt Động Tuần',
    weeklyActivityDesc: 'Tiến độ học tập của bạn tuần này',
    successScore: 'Điểm Thành Công',
    overallProgress: 'Tiến độ tổng thể của bạn',
    amazingWork: 'Tuyệt vời! 🎉',
    keepGoing: 'Tiếp tục phát huy! 💪',
    practiceMore: 'Hãy luyện tập thêm! 🌱',
    dailyTip: 'Mẹo Hàng Ngày',
    dailyTipContent: '💡 Luyện tập tạo nên sự hoàn hảo! Cố gắng hoàn thành ít nhất một bài học mỗi ngày để xây dựng chuỗi ngày mạnh mẽ.',
    quickActions: 'Hành Động Nhanh',
    xpToNext: '/ 1000 XP đến cấp tiếp',
    leaderboard: 'Bảng Xếp Hạng',
    topPlayers: 'Người Chơi Hàng Đầu',
    rank: 'Hạng',
    player: 'Người Chơi',
    you: 'Bạn',
    viewAllLeaderboard: 'Xem Tất Cả Người Chơi',
  },
  leaderboard: {
    title: 'Bảng Xếp Hạng Toàn Cầu',
    subtitle: 'Những chiến binh lập trình hàng đầu từ khắp nơi trên thế giới',
    globalRankings: 'Xếp Hạng Toàn Cầu',
    rank: 'Hạng',
    player: 'Người Chơi',
    level: 'Cấp Độ',
    xp: 'XP',
    streak: 'Chuỗi Ngày',
    achievements: 'Thành Tích',
    completedLessons: 'Đã Hoàn Thành',
    joinDate: 'Tham Gia',
    status: 'Trạng Thái',
    online: 'Trực Tuyến',
    offline: 'Ngoại Tuyến',
    youAreHere: 'Bạn ở đây!',
    topPerformers: 'Người Chơi Xuất Sắc',
    risingStars: 'Ngôi Sao Đang Lên',
    allPlayers: 'Tất Cả Người Chơi',
    searchPlayers: 'Tìm kiếm người chơi...',
    filterBy: 'Lọc theo',
    sortByXP: 'Sắp xếp theo XP',
    sortByLevel: 'Sắp xếp theo Cấp Độ',
    sortByStreak: 'Sắp xếp theo Chuỗi Ngày',
    noPlayersFound: 'Không tìm thấy người chơi',
    totalPlayers: 'Tổng Số Người Chơi',
    activeToday: 'Hoạt Động Hôm Nay',
  },
  lessons: {
    chapter: 'Chương',
    lesson: 'Bài học',
    quiz: 'Bài kiểm tra',
    exercise: 'Bài tập',
    theory: 'Lý thuyết',
    practice: 'Thực hành',
    vocabulary: 'Từ vựng',
    grammar: 'Ngữ pháp',
    reading: 'Đọc hiểu',
    writing: 'Viết',
    listening: 'Nghe',
    speaking: 'Nói',
    checkAnswer: 'Kiểm tra đáp án',
    showHint: 'Hiện gợi ý',
    tryAgain: 'Thử lại',
    correct: 'Đúng rồi!',
    incorrect: 'Sai rồi',
    completed: 'Hoàn thành',
    inProgress: 'Đang học',
    locked: 'Đã khóa',
    available: 'Có sẵn',
    xpEarned: 'XP đạt được',
    starsEarned: 'Sao đạt được',
    perfectScore: 'Điểm tuyệt đối!',
    goodJob: 'Làm tốt lắm!',
    keepPracticing: 'Tiếp tục luyện tập!',
    questionOf: 'Câu hỏi {current}/{total}',
    score: 'Điểm',
    timeSpent: 'Thời gian',
    minutes: 'phút',
  },
  classes: {
    title: 'Lớp học',
    allClasses: 'Tất cả lớp',
    myClasses: 'Lớp của tôi',
    classProgress: 'Tiến độ lớp',
    lessonsCount: '{count} bài học',
    estimatedTime: '{minutes} phút',
    xpReward: '{xp} XP',
    startClass: 'Bắt đầu lớp',
    continueClass: 'Tiếp tục',
    reviewClass: 'Ôn tập',
    classCompleted: 'Hoàn thành lớp!',
    starsNeeded: 'Cần {stars} sao',
  },
  achievements: {
    title: 'Thành tích',
    totalStars: 'Tổng số sao',
    badges: 'Huy hiệu',
    recentAchievements: 'Thành tích gần đây',
    allAchievements: 'Tất cả thành tích',
    unlocked: 'Đã mở khóa',
    locked: 'Đã khóa',
    progress: 'Tiến độ',
    viewAll: 'Xem Tất Cả',
    backToProfile: 'Quay lại Hồ sơ',
    firstStar: { name: 'Sao Đầu Tiên', description: 'Đạt được ngôi sao đầu tiên', requirement: 'Hoàn thành bất kỳ cấp độ nào với 1 sao' },
    starCollector: { name: 'Người Sưu Tầm Sao', description: 'Thu thập 10 ngôi sao', requirement: 'Đạt 10 sao tổng cộng' },
    starMaster: { name: 'Bậc Thầy Sao', description: 'Thu thập 25 ngôi sao', requirement: 'Đạt 25 sao tổng cộng' },
    starLegend: { name: 'Huyền Thoại Sao', description: 'Thu thập 50 ngôi sao', requirement: 'Đạt 50 sao tổng cộng' },
    starChampion: { name: 'Nhà Vô Địch Sao', description: 'Thu thập 100 ngôi sao', requirement: 'Đạt 100 sao tổng cộng' },
    firstSteps: { name: 'Bước Đầu Tiên', description: 'Hoàn thành cấp độ đầu tiên', requirement: 'Hoàn thành 1 cấp độ' },
    gettingStarted: { name: 'Bắt Đầu Hành Trình', description: 'Hoàn thành 5 cấp độ', requirement: 'Hoàn thành 5 cấp độ tổng cộng' },
    onARoll: { name: 'Đang Lên Đà', description: 'Hoàn thành 10 cấp độ', requirement: 'Hoàn thành 10 cấp độ tổng cộng' },
    levelMaster: { name: 'Bậc Thầy Cấp Độ', description: 'Hoàn thành 25 cấp độ', requirement: 'Hoàn thành 25 cấp độ tổng cộng' },
    efficiencyExpert: { name: 'Chuyên Gia Hiệu Quả', description: 'Hoàn thành cấp độ với số nước đi tối ưu', requirement: 'Hoàn thành cấp độ với số nước đi tối thiểu' },
    optimizationPro: { name: 'Chuyên Gia Tối Ưu', description: 'Hoàn thành 5 cấp độ với số nước đi tối ưu', requirement: 'Đạt tối ưu ở 5 cấp độ' },
    perfectScore: { name: 'Điểm Hoàn Hảo', description: 'Đạt 3 sao với số nước đi tối ưu', requirement: '3★ + Tối ưu ở 1 cấp độ' },
  },
  profile: {
    title: 'Hồ sơ',
    myProfile: 'Hồ Sơ Của Tôi',
    joined: 'Tham gia',
    continueLearning: 'Tiếp Tục Học',
    experiencePoints: 'Điểm Kinh Nghiệm',
    advancement: 'Cấp Độ',
    lessonsLabel: 'Bài Học',
    completed: 'Hoàn Thành',
    time: 'Thời Gian',
    currentStreak: 'Chuỗi Hiện Tại',
    days: 'ngày',
    keepItUp: 'Tiếp tục phát huy! Đăng nhập ngày mai để duy trì chuỗi.',
    completeToStart: 'Hoàn thành một bài học để bắt đầu chuỗi!',
    averageScore: 'Điểm Trung Bình',
    outstandingScore: 'Xuất sắc! Tiếp tục luyện tập để tiến bộ hơn.',
    completeQuizzes: 'Hoàn thành bài kiểm tra để xem điểm',
    badges: 'Huy Hiệu',
    moreBadges: 'Còn nhiều huy hiệu để đạt được',
    keepPracticing: 'Tiếp tục luyện tập',
    detailedStats: 'Thống Kê Chi Tiết',
    exercisesCompleted: 'Bài Tập Hoàn Thành',
    successRate: 'Tỷ Lệ Thành Công',
    totalTimeInvested: 'Tổng Thời Gian Đầu Tư',
    loadingProfile: 'Đang tải hồ sơ của bạn...',
  },
  settings: {
    title: 'Cài đặt',
    account: 'Tài khoản',
    preferences: 'Tùy chọn',
    notifications: 'Thông báo',
    language: 'Ngôn ngữ',
    interfaceLanguage: 'Ngôn ngữ giao diện',
    learningLanguage: 'Ngôn ngữ học',
    theme: 'Giao diện',
    darkMode: 'Chế độ tối',
    lightMode: 'Chế độ sáng',
    systemMode: 'Hệ thống',
    dailyGoal: 'Mục tiêu hàng ngày',
    scanlineEffect: 'Hiệu ứng Scanline',
    reducedMotion: 'Giảm chuyển động',
    focusMode: 'Chế độ tập trung',
  },
  dojo: {
    title: 'Lớp Dojo',
    joinClass: 'Tham gia lớp',
    createClass: 'Tạo lớp',
    classCode: 'Mã lớp',
    enterCode: 'Nhập mã lớp',
    students: 'Học sinh',
    teacher: 'Giáo viên',
    points: 'Điểm',
    leaderboard: 'Bảng xếp hạng',
    awardPoints: 'Thưởng điểm',
  },
  errors: {
    notFound: 'Không tìm thấy trang',
    unauthorized: 'Bạn không có quyền xem trang này',
    serverError: 'Đã xảy ra lỗi',
    networkError: 'Lỗi mạng. Vui lòng kiểm tra kết nối.',
    invalidInput: 'Đầu vào không hợp lệ',
    tryAgainLater: 'Vui lòng thử lại sau',
  },
  subscribe: {
    pro: 'Sproutsly Pro',
    unlockPotential: 'Mở Khóa Tiềm Năng Của Bạn',
    unlimitedAccess: 'Truy cập không giới hạn tất cả khóa học, thử thách và nội dung mới.',
    allCourses: 'Tất Cả Khóa Học',
    allCoursesDesc: 'Truy cập mọi khóa học Junior & Senior',
    pythonChallenges: 'Thử Thách Python',
    pythonChallengesDesc: 'Bài tập lập trình robot tương tác',
    unlimitedProgress: 'Tiến Độ Không Giới Hạn',
    unlimitedProgressDesc: 'Học theo tốc độ của bạn, không giới hạn',
    newContent: 'Nội Dung Mới',
    newContentDesc: 'Nhận quyền truy cập các khóa học mới khi phát hành',
    lifetimeUpdates: 'Cập Nhật Trọn Đời',
    lifetimeUpdatesDesc: 'Khi đã mở khóa, tận hưởng các cải tiến liên tục',
    fullAccess: 'Truy Cập Đầy Đủ',
    perMonth: '/tháng',
    contactToStart: 'Liên hệ để bắt đầu',
    howToSubscribe: 'Cách Đăng Ký',
    contactInfo: 'Liên hệ chúng tôi để sắp xếp thanh toán và tài khoản của bạn sẽ được mở khóa trong 24 giờ.',
    contactForAccess: 'Liên Hệ Để Truy Cập',
    youHaveAccess: 'Bạn đã có quyền truy cập đầy đủ!',
    enjoyUnlimited: 'Tận hưởng quyền truy cập không giới hạn tất cả khóa học. Chúc bạn học vui vẻ!',
    goToCourses: 'Đi Đến Khóa Học',
    securePayment: 'Thanh Toán An Toàn',
    secureInfo: 'Quyền truy cập của bạn được kích hoạt ngay sau khi xác nhận.',
  },
  courses: {
    title: 'Khóa Học',
    juniorTrack: 'Lộ Trình Junior',
    seniorTrack: 'Lộ Trình Senior',
    ages: 'Độ tuổi',
    unlockAll: 'Mở Khóa Tất Cả Khóa Học',
    start: 'Bắt Đầu',
    continue: 'Tiếp Tục',
    completed: 'Hoàn Thành',
    locked: 'Đã Khóa',
    lessons: 'bài học',
  },
  admin: {
    title: 'Bảng Điều Khiển Quản Trị',
    userManagement: 'Quản Lý Người Dùng',
    grantAccess: 'Cấp Quyền Truy Cập',
    revokeAccess: 'Thu Hồi Quyền Truy Cập',
    email: 'Email',
    status: 'Trạng Thái',
    actions: 'Hành Động',
    searchUsers: 'Tìm kiếm người dùng...',
    noUsers: 'Không tìm thấy người dùng',
    accessGranted: 'Đã cấp quyền truy cập thành công',
    accessRevoked: 'Đã thu hồi quyền truy cập thành công',
  },
  missions: {
    title: "Học Viện Nhiệm Vụ",
    subtitle: "Làm chủ công cụ của một điệp viên dữ liệu hiện đại.",
    welcome: "Chào mừng đến Học Viện!",
    back: "Quay lại lộ trình",
    tracks: {
      title: "Chọn Con Đường Sự Nghiệp",
      subtitle: "Mỗi điệp viên đều có chuyên môn. Bạn sẽ chọn logic (Python) hay dữ liệu (SQL)?",
      python: {
        title: "Lập Trình Viên Python",
        desc: "Làm chủ ngôn ngữ logic. Viết script, tự động hóa và xây dựng AI agent.",
      },
      sql: {
        title: "Thám Tử Dữ Liệu",
        desc: "Làm chủ ngôn ngữ dữ liệu. Khám phá những bí mật ẩn giấu trong cơ sở dữ liệu lớn.",
      },
    },
    status: {
      completed: "Hoàn thành",
      briefing: "Chỉ đạo",
      logicMap: "Bản đồ Logic",
      liveOutput: "Kết quả trực tiếp",
    },
    career: {
       unlock: "Mở Khóa Sự Nghiệp!",
       continue: "Tiếp Tục Nhiệm Vụ",
       pythonBadge: "Kiến Trúc Sư Tên Lửa",
       sqlBadge: "Thám Tử Dữ Liệu"
    }
  },
  commandCenter: {
    title: "Trung Tâm Chỉ Huy",
    systemsOnline: "Hệ Thống Hoạt Động",
    xp: "XP",
    streak: "Chuỗi",
    stars: "Sao",
    rank: "Hạng",
    neuralSync: "Đồng_Bộ_Thần_Kinh",
    statusReport: "Báo Cáo Trạng Thái",
    overall: "Tổng",
    sectorAlpha: "Khu Vực Alpha",
    sectorBeta: "Khu Vực Beta",
    sectorGamma: "Khu Vực Gamma",
    sectorDelta: "Khu Vực Delta",
    active: "Đang Hoạt Động",
    inProgress: "Đang Tiến Hành",
    locked: "Đã Khóa",
    lessons: "Bài Học",
    time: "Thời Gian",
    gameHub: "Trung Tâm Trò Chơi",
    missionHub: "Trung Tâm Nhiệm Vụ",
    simulationActive: "Mô_Phỏng_Đang_Chạy",
    protocolPending: "Giao_Thức_Đang_Chờ",
    levelsCleared: "Cấp Độ Đã Qua",
    bestTime: "Thời Gian Tốt Nhất",
    highScore: "Điểm Cao Nhất",
    activeMission: "Nhiệm Vụ Hiện Tại",
    xpReward: "Phần Thưởng XP",
    difficulty: "Độ Khó",
    enterSimulation: "Vào Mô Phỏng",
    accessProtocols: "Truy Cập Giao Thức",
    priorityTask: "Nhiệm_Vụ_Ưu_Tiên",
    nextObjective: "Mục Tiêu Tiếp Theo",
    initialize: "Khởi Tạo",
    estTime: "Dự kiến",
    loading: "Đang khởi tạo Trung Tâm Chỉ Huy...",
  },
  sidebar: {
    operations: "Hoạt Động",
    commandCenter: "Trung Tâm Chỉ Huy",
    missionHub: "Trung Tâm Nhiệm Vụ",
    gameHub: "Trung Tâm Trò Chơi",
    neuralData: "Dữ Liệu Thần Kinh",
    archives: "Kho Lưu Trữ",
    skillMatrix: "Ma Trận Kỹ Năng",
    neuralNetwork: "Mạng Lưới Thần Kinh",
    system: "Hệ Thống",
    settings: "Cài Đặt",
    profile: "Hồ Sơ",
    playground: "Sân Thử",
    typewriter: "Máy Đánh Chữ",
    adminConsole: "Bảng Quản Trị",
    disconnect: "Ngắt Kết Nối",
    sectorProgress: "Khu Vực Alpha",
  },
};

// Polish translations
export const pl: Translations = {
  common: {
    welcome: 'Witaj',
    welcomeBack: 'Witaj ponownie',
    loading: 'Ładowanie...',
    error: 'Błąd',
    success: 'Sukces',
    save: 'Zapisz',
    cancel: 'Anuluj',
    confirm: 'Potwierdź',
    delete: 'Usuń',
    edit: 'Edytuj',
    back: 'Wróć',
    next: 'Dalej',
    previous: 'Poprzedni',
    submit: 'Wyślij',
    close: 'Zamknij',
    search: 'Szukaj',
    filter: 'Filtruj',
    sortBy: 'Sortuj według',
    viewAll: 'Zobacz wszystko',
    seeMore: 'Zobacz więcej',
    seeLess: 'Zobacz mniej',
    more: 'Więcej',
    of: 'z',
  },
  nav: {
    dashboard: 'Panel',
    classes: 'Klasy',
    game: 'Gra',
    achievements: 'Osiągnięcia',
    dojoClasses: 'Klasy Dojo',
    teacher: 'Nauczyciel',
    profile: 'Profil',
    settings: 'Ustawienia',
    signOut: 'Wyloguj się',
    learningTrack: 'Ścieżka nauki',
    interfaceLanguage: 'Język',
  },
  auth: {
    back: "Powrót",
    backToHome: "Powrót do strony głównej",
    welcome: "Witaj z Powrotem",
    agent: "Agent",
    subtitle: "Twoja neuralna ścieżka czeka. Zaloguj się, aby kontynuować misję i odblokować kolejne poziomy.",
    features: {
      levels: "80+ Poziomów",
      levelsDesc: "Python, SQL, Data Engineering",
      feedback: "Natychmiastowy Feedback",
      feedbackDesc: "Sprawdzanie kodu w czasie rzeczywistym",
      progress: "Twoje Postępy",
      progressDesc: "Zapisane bezpiecznie w chmurze"
    },
    signIn: "Zaloguj się",
    secure: "Bezpieczna Autoryzacja"
  },
  dashboard: {
    title: 'Nauka',
    subtitle: 'Kontynuuj swoją przygodę z nauką',
    continueLesson: 'Kontynuuj',
    startLesson: 'Rozpocznij',
    yourProgress: 'Twój postęp',
    recentActivity: 'Ostatnia aktywność',
    streak: 'Seria',
    streakDays: 'dni',
    dayStreak: 'seria dni',
    totalXP: 'Łączne XP',
    level: 'Poziom',
    lessonsCompleted: 'Ukończone lekcje',
    classesCompleted: 'Ukończone klasy',
    xpToNextLevel: 'XP do następnego poziomu',
    keepItUp: 'Tak trzymaj!',
    startYourStreak: 'Rozpocznij swoją serię dzisiaj!',
    readyToContinue: 'Gotowy do kontynuacji swojej przygody z kodowaniem?',
    startLearning: 'Rozpocznij Naukę',
    experiencePoints: 'Punkty doświadczenia',
    yourLearningPath: 'Twoja Ścieżka Nauki',
    viewAll: 'Zobacz Wszystkie',
    notStarted: 'Nie Rozpoczęto',
    completed: 'Ukończono',
    inProgress: 'W Trakcie',
    lessons: 'lekcji',
    noClassesAvailable: 'Brak dostępnych klas',
    weeklyActivity: 'Tygodniowa Aktywność',
    weeklyActivityDesc: 'Twój postęp w nauce w tym tygodniu',
    successScore: 'Wynik Sukcesu',
    overallProgress: 'Twój ogólny postęp',
    amazingWork: 'Świetna robota! 🎉',
    keepGoing: 'Tak trzymaj! 💪',
    practiceMore: 'Ćwiczmy więcej! 🌱',
    dailyTip: 'Wskazówka Dnia',
    dailyTipContent: '💡 Praktyka czyni mistrza! Staraj się ukończyć przynajmniej jedną lekcję każdego dnia, aby zbudować silną serię.',
    quickActions: 'Szybkie Akcje',
    xpToNext: '/ 1000 XP do następnego',
    leaderboard: 'Ranking',
    topPlayers: 'Najlepsi Gracze',
    rank: 'Pozycja',
    player: 'Gracz',
    you: 'Ty',
    viewAllLeaderboard: 'Zobacz Wszystkich Graczy',
  },
  leaderboard: {
    title: 'Globalny Ranking',
    subtitle: 'Najlepsi wojownicy kodowania z całego świata',
    globalRankings: 'Rankingi Globalne',
    rank: 'Pozycja',
    player: 'Gracz',
    level: 'Poziom',
    xp: 'XP',
    streak: 'Seria',
    achievements: 'Osiągnięcia',
    completedLessons: 'Ukończone',
    joinDate: 'Dołączył',
    status: 'Status',
    online: 'Online',
    offline: 'Offline',
    youAreHere: 'Jesteś tutaj!',
    topPerformers: 'Najlepsi Gracze',
    risingStars: 'Wschodzące Gwiazdy',
    allPlayers: 'Wszyscy Gracze',
    searchPlayers: 'Szukaj graczy...',
    filterBy: 'Filtruj według',
    sortByXP: 'Sortuj według XP',
    sortByLevel: 'Sortuj według Poziomu',
    sortByStreak: 'Sortuj według Serii',
    noPlayersFound: 'Nie znaleziono graczy',
    totalPlayers: 'Łączna Liczba Graczy',
    activeToday: 'Aktywni Dzisiaj',
  },
  lessons: {
    chapter: 'Rozdział',
    lesson: 'Lekcja',
    quiz: 'Quiz',
    exercise: 'Ćwiczenie',
    theory: 'Teoria',
    practice: 'Praktyka',
    vocabulary: 'Słownictwo',
    grammar: 'Gramatyka',
    reading: 'Czytanie',
    writing: 'Pisanie',
    listening: 'Słuchanie',
    speaking: 'Mówienie',
    checkAnswer: 'Sprawdź odpowiedź',
    showHint: 'Pokaż podpowiedź',
    tryAgain: 'Spróbuj ponownie',
    correct: 'Poprawnie!',
    incorrect: 'Niepoprawnie',
    completed: 'Ukończono',
    inProgress: 'W trakcie',
    locked: 'Zablokowane',
    available: 'Dostępne',
    xpEarned: 'Zdobyte XP',
    starsEarned: 'Zdobyte gwiazdki',
    perfectScore: 'Idealny wynik!',
    goodJob: 'Świetna robota!',
    keepPracticing: 'Ćwicz dalej!',
    questionOf: 'Pytanie {current} z {total}',
    score: 'Wynik',
    timeSpent: 'Czas',
    minutes: 'minut',
  },
  classes: {
    title: 'Klasy',
    allClasses: 'Wszystkie klasy',
    myClasses: 'Moje klasy',
    classProgress: 'Postęp klasy',
    lessonsCount: '{count} lekcji',
    estimatedTime: '{minutes} min',
    xpReward: '{xp} XP',
    startClass: 'Rozpocznij klasę',
    continueClass: 'Kontynuuj',
    reviewClass: 'Powtórz',
    classCompleted: 'Klasa ukończona!',
    starsNeeded: 'Potrzeba {stars} gwiazdek',
  },
  achievements: {
    title: 'Osiągnięcia',
    totalStars: 'Łączna liczba gwiazdek',
    badges: 'Odznaki',
    recentAchievements: 'Ostatnie osiągnięcia',
    allAchievements: 'Wszystkie osiągnięcia',
    unlocked: 'Odblokowane',
    locked: 'Zablokowane',
    progress: 'Postęp',
    viewAll: 'Zobacz Wszystko',
    backToProfile: 'Wróć do Profilu',
    firstStar: { name: 'Pierwsza Gwiazdka', description: 'Zdobądź swoją pierwszą gwiazdkę', requirement: 'Ukończ dowolny poziom z 1 gwiazdką' },
    starCollector: { name: 'Kolekcjoner Gwiazdek', description: 'Zbierz 10 gwiazdek', requirement: 'Zdobądź 10 gwiazdek łącznie' },
    starMaster: { name: 'Mistrz Gwiazdek', description: 'Zbierz 25 gwiazdek', requirement: 'Zdobądź 25 gwiazdek łącznie' },
    starLegend: { name: 'Legenda Gwiazdek', description: 'Zbierz 50 gwiazdek', requirement: 'Zdobądź 50 gwiazdek łącznie' },
    starChampion: { name: 'Mistrz Gwiazdek', description: 'Zbierz 100 gwiazdek', requirement: 'Zdobądź 100 gwiazdek łącznie' },
    firstSteps: { name: 'Pierwsze Kroki', description: 'Ukończ swój pierwszy poziom', requirement: 'Ukończ 1 poziom' },
    gettingStarted: { name: 'Dobry Start', description: 'Ukończ 5 poziomów', requirement: 'Ukończ 5 poziomów łącznie' },
    onARoll: { name: 'Na Fali', description: 'Ukończ 10 poziomów', requirement: 'Ukończ 10 poziomów łącznie' },
    levelMaster: { name: 'Mistrz Poziomów', description: 'Ukończ 25 poziomów', requirement: 'Ukończ 25 poziomów łącznie' },
    efficiencyExpert: { name: 'Ekspert Wydajności', description: 'Ukończ poziom optymalną liczbą ruchów', requirement: 'Ukończ poziom minimalną liczbą ruchów' },
    optimizationPro: { name: 'Profesjonalista Optymalizacji', description: 'Ukończ 5 poziomów optymalną liczbą ruchów', requirement: 'Osiągnij optymalizację na 5 poziomach' },
    perfectScore: { name: 'Idealny Wynik', description: 'Zdobądź 3 gwiazdki z optymalną liczbą ruchów', requirement: '3★ + Optymalizacja na 1 poziomie' },
  },
  profile: {
    title: 'Profil',
    myProfile: 'Mój Profil',
    joined: 'Dołączył/a',
    continueLearning: 'Kontynuuj Naukę',
    experiencePoints: 'Punkty Doświadczenia',
    advancement: 'Poziom',
    lessonsLabel: 'Lekcje',
    completed: 'Ukończone',
    time: 'Czas',
    currentStreak: 'Aktualna Seria',
    days: 'dni',
    keepItUp: 'Tak trzymaj! Zaloguj się jutro, aby przedłużyć serię.',
    completeToStart: 'Ukończ lekcję, aby rozpocząć serię!',
    averageScore: 'Średni Wynik',
    outstandingScore: 'Doskonale! Ćwicz dalej, aby się rozwijać.',
    completeQuizzes: 'Rozwiąż quiz, aby zobaczyć wynik',
    badges: 'Odznaki',
    moreBadges: 'Więcej odznak do zdobycia',
    keepPracticing: 'Ćwicz dalej',
    detailedStats: 'Szczegółowe Statystyki',
    exercisesCompleted: 'Ukończone Ćwiczenia',
    successRate: 'Wskaźnik Sukcesu',
    totalTimeInvested: 'Całkowity Czas',
    loadingProfile: 'Ładowanie profilu...',
  },
  settings: {
    title: 'Ustawienia',
    account: 'Konto',
    preferences: 'Preferencje',
    notifications: 'Powiadomienia',
    language: 'Język',
    interfaceLanguage: 'Język interfejsu',
    learningLanguage: 'Język nauki',
    theme: 'Motyw',
    darkMode: 'Tryb ciemny',
    lightMode: 'Tryb jasny',
    systemMode: 'Systemowy',
    dailyGoal: 'Cel dzienny',
    scanlineEffect: 'Efekt Skanowania (CRT)',
    reducedMotion: 'Zredukowany Ruch',
    focusMode: 'Tryb Skupienia',
  },
  dojo: {
    title: 'Klasy Dojo',
    joinClass: 'Dołącz do klasy',
    createClass: 'Utwórz klasę',
    classCode: 'Kod klasy',
    enterCode: 'Wprowadź kod klasy',
    students: 'Uczniowie',
    teacher: 'Nauczyciel',
    points: 'Punkty',
    leaderboard: 'Ranking',
    awardPoints: 'Przyznaj punkty',
  },
  errors: {
    notFound: 'Strona nie znaleziona',
    unauthorized: 'Nie masz uprawnień do tej strony',
    serverError: 'Coś poszło nie tak',
    networkError: 'Błąd sieci. Sprawdź połączenie.',
    invalidInput: 'Nieprawidłowe dane',
    tryAgainLater: 'Spróbuj ponownie później',
  },
  subscribe: {
    pro: 'Sproutsly Pro',
    unlockPotential: 'Odblokuj Swój Pełny Potencjał',
    unlimitedAccess: 'Uzyskaj nieograniczony dostęp do wszystkich kursów, wyzwań i nowych treści.',
    allCourses: 'Wszystkie Kursy',
    allCoursesDesc: 'Dostęp do każdego kursu w ścieżkach Junior i Senior',
    pythonChallenges: 'Wyzwania Python',
    pythonChallengesDesc: 'Interaktywne ćwiczenia programowania robotów',
    unlimitedProgress: 'Nieograniczony Postęp',
    unlimitedProgressDesc: 'Ucz się we własnym tempie, bez ograniczeń',
    newContent: 'Nowe Treści',
    newContentDesc: 'Uzyskaj dostęp do nowych kursów w momencie ich wydania',
    lifetimeUpdates: 'Dożywotnie Aktualizacje',
    lifetimeUpdatesDesc: 'Po odblokowaniu ciesz się ciągłymi ulepszeniami',
    fullAccess: 'Pełny Dostęp',
    perMonth: '/miesiąc',
    contactToStart: 'Skontaktuj się, aby rozpocząć',
    howToSubscribe: 'Jak Zasubskrybować',
    contactInfo: 'Skontaktuj się z nami, aby ustalić płatność, a Twoje konto zostanie odblokowane w ciągu 24 godzin.',
    contactForAccess: 'Kontakt w Sprawie Dostępu',
    youHaveAccess: 'Masz pełny dostęp!',
    enjoyUnlimited: 'Ciesz się nieograniczonym dostępem do wszystkich kursów. Miłej nauki!',
    goToCourses: 'Przejdź do Kursów',
    securePayment: 'Bezpieczna Płatność',
    secureInfo: 'Twój dostęp jest aktywowany natychmiast po potwierdzeniu.',
  },
  courses: {
    title: 'Kursy',
    juniorTrack: 'Ścieżka Junior',
    seniorTrack: 'Ścieżka Senior',
    ages: 'Wiek',
    unlockAll: 'Odblokuj Wszystkie Kursy',
    start: 'Rozpocznij',
    continue: 'Kontynuuj',
    completed: 'Ukończone',
    locked: 'Zablokowane',
    lessons: 'lekcji',
  },
  admin: {
    title: 'Panel Administratora',
    userManagement: 'Zarządzanie Użytkownikami',
    grantAccess: 'Przyznaj Dostęp',
    revokeAccess: 'Cofnij Dostęp',
    email: 'Email',
    status: 'Status',
    actions: 'Akcje',
    searchUsers: 'Szukaj użytkowników...',
    noUsers: 'Nie znaleziono użytkowników',
    accessGranted: 'Dostęp przyznany pomyślnie',
    accessRevoked: 'Dostęp cofnięty pomyślnie',
  },
  missions: {
    title: "Akademia Misji",
    subtitle: "Opanuj narzędzia nowoczesnego agenta danych.",
    welcome: "Witaj w Akademii!",
    back: "Wróć do Ścieżek",
    tracks: {
      title: "Wybierz Ścieżkę Kariery",
      subtitle: "Każdy agent ma specjalizację. Wybierasz logikę (Python) czy dane (SQL)?",
      python: {
        title: "Programista Python",
        desc: "Opanuj język logiki. Twórz skrypty, automatyzuj zadania i buduj agentów AI.",
      },
      sql: {
        title: "Detektyw Danych",
        desc: "Opanuj język danych. Odkrywaj sekrety ukryte w wielkich bazach danych.",
      },
    },
    status: {
      completed: "Ukończono",
      briefing: "Odprawa",
      logicMap: "Mapa Logiczna",
      liveOutput: "Wynik na Żywo",
    },
    career: {
       unlock: "Ścieżka Kariery Odblokowana!",
       continue: "Kontynuuj Misję",
       pythonBadge: "Rakietowy Architekt",
       sqlBadge: "Detektyw Danych"
    }
  },
  commandCenter: {
    title: "Centrum Dowodzenia",
    systemsOnline: "Systemy Aktywne",
    xp: "XP",
    streak: "Seria",
    stars: "Gwiazdki",
    rank: "Ranga",
    neuralSync: "Synchronizacja_Neuronowa",
    statusReport: "Raport Stanu",
    overall: "Ogółem",
    sectorAlpha: "Sektor Alpha",
    sectorBeta: "Sektor Beta",
    sectorGamma: "Sektor Gamma",
    sectorDelta: "Sektor Delta",
    active: "Aktywny",
    inProgress: "W Trakcie",
    locked: "Zablokowany",
    lessons: "Lekcje",
    time: "Czas",
    gameHub: "Centrum Gier",
    missionHub: "Centrum Misji",
    simulationActive: "Symulacja_Aktywna",
    protocolPending: "Protokół_Oczekujący",
    levelsCleared: "Ukończone Poziomy",
    bestTime: "Najlepszy Czas",
    highScore: "Najwyższy Wynik",
    activeMission: "Aktywna Misja",
    xpReward: "Nagroda XP",
    difficulty: "Trudność",
    enterSimulation: "Wejdź do Symulacji",
    accessProtocols: "Dostęp do Protokołów",
    priorityTask: "Zadanie_Priorytetowe",
    nextObjective: "Następny Cel",
    initialize: "Inicjalizuj",
    estTime: "Szac.",
    loading: "Inicjalizacja Centrum Dowodzenia...",
  },
  sidebar: {
    operations: "Operacje",
    commandCenter: "Centrum Dowodzenia",
    missionHub: "Centrum Misji",
    gameHub: "Centrum Gier",
    neuralData: "Dane Neuronowe",
    archives: "Archiwum",
    skillMatrix: "Matryca Umiejętności",
    neuralNetwork: "Sieć Neuronowa",
    system: "System",
    settings: "Ustawienia",
    profile: "Profil",
    playground: "Plac Ćwiczeń",
    typewriter: "Maszyna do Pisania",
    adminConsole: "Konsola Admina",
    disconnect: "Rozłącz",
    sectorProgress: "Sektor Alpha",
  },
};

// All translations
export const translations: Record<Locale, Translations> = {
  en,
  vi,
  pl,
};

// Get translation for a specific locale
export function getTranslation(locale: Locale): Translations {
  return translations[locale] || en;
}

// Default locale
export const DEFAULT_LOCALE: Locale = 'en';

// Available locales for display
export const AVAILABLE_LOCALES: { code: Locale; name: string; nativeName: string; flag: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
];
