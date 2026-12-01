/**
 * types.ts
 * Translation dictionary keys and contracts for bilingual UI.
 * Strict < 100 LOC.
 */

export interface UiTranslations {
  // Navigation
  navClassroom: string;
  navStudyHub: string;
  navPyq: string;
  navRevision: string;
  navAccount: string;
  navDesk: string;
  navBattle: string;
  navStemLab: string;
  navProfile: string;

  // Major App Sections & Headers
  studyDesk: string;
  studentHub: string;
  profile: string;
  books: string;
  analytics: string;
  kiara: string;
  counselor: string;
  scholar: string;

  // Teaching Lifecycle (5 phases)
  phaseIntro: string;
  phaseConcept: string;
  phaseExample: string;
  phaseDoubt: string;
  phaseTransition: string;

  // Classroom Action Buttons
  startClass: string;
  endClass: string;
  liveWhiteboard: string;
  muteMic: string;
  unmuteMic: string;
  askCherryMaam: string;
  wakeCherryMaam: string;
  connecting: string;
  paused: string;
  liveBadge: string;
  resume: string;
  pause: string;

  // Doubts & Quick Actions
  quickDoubt: string;
  askDoubtTitle: string;
  askDoubtSubtitle: string;
  closeBtn: string;
  doubtSentTitle: string;
  doubtSentSubtitle: string;
  doubtPlaceholder: string;
  sendBtn: string;
  pressEnterToSend: string;

  // Common Headers & Badges
  liveSession: string;
  academicNotes: string;
  predictionPoll: string;
  doubtBreakdown: string;
  switchLanguage: string;
  selectUiLanguage: string;
  defaultEnglishBadge: string;

  // Study Desk - Sections & Steps
  chooseSubject: string;
  step1Of2: string;
  step2Of2: string;
  changeProfile: string;
  chooseLearningMode: string;
  directStudyTitle: string;
  directStudySubtitle: string;
  uploadContent: string;
  documentTab: string;
  youtubeTab: string;
  dragFilesHint: string;
  uploadCopyPrompt: string;
  uploadBookPrompt: string;
  uploadDoubtPrompt: string;
  analyzingContent: string;

  // Subjects
  subjMaths: string;
  subjPhysics: string;
  subjChemistry: string;
  subjBiology: string;
  subjAllScience: string;
  subjComputerScience: string;
  subjComputerApplications: string;
  subjEconomics: string;
  subjSocialScience: string;
  subjEnvironmentalStudies: string;
  subjEnglish: string;
  subjHistory: string;

  // Learning Modes
  modeGuide: string;
  modeGuideDesc: string;
  modeExplainer: string;
  modeExplainerDesc: string;
  modeMistake: string;
  modeMistakeDesc: string;
  modeDoubt: string;
  modeDoubtDesc: string;
  modeHomework: string;
  modeHomeworkDesc: string;
  modeCheatSheet: string;
  modeCheatSheetDesc: string;
  modePodcast: string;
  modePodcastDesc: string;
  modePyq: string;
  modePyqDesc: string;
  modeMagicStudio: string;
  modeMagicStudioDesc: string;

  // Direct Topic Modal
  liveVoice1on1Class: string;
  liveVoiceClassDesc: string;
  typeTopicOption: string;
  typeTopicOptionDesc: string;
  startClassBtn: string;
  typeTopicPlaceholder: string;
  orPickChapter: string;

  // Study Desk Hero Banner & Badges
  activeStudyRoom: string;
  streak: string;
  dayUnit: string;
  welcomeGreeting: string;
  studyRoomDesc: string;
  systemLive: string;
  classPrefix: string;

  // Upload Deck Dynamic Processing & YouTube
  scanningMistakes: string;
  extractingDoubts: string;
  mappingUnits: string;
  youtubeUrlLabel: string;
  extractingLecture: string;
  importAndTeach: string;

  // Navigation & Workspace Headers
  backToDesk: string;
  classroomWorkspaces: string;

  // Student Profile & Identity
  studentNameLabel: string;
  classGradeLabel: string;
  boardLabel: string;
  mediumLanguageLabel: string;
  editBtn: string;
  saveUpdatesBtn: string;
  savingBtn: string;
  cancelBtn: string;
  classLabel: string;
  mediumLabel: string;
  verifiedScholar: string;
  guestProfile: string;

  // Academic Progress & Milestones
  academicProgress: string;
  classesCount: string;
  slidesSavedCount: string;
  activeScholarBadge: string;
  badgeUnlocked: string;
  badgeDesc: string;

  // Profile Quick Actions & Session
  referAndEarn: string;
  fiveLevelPlan: string;
  referEarnDesc: string;
  openReferHub: string;
  counselorCardTitle: string;
  counselorDesc: string;
  chatFullBtn: string;
  liveVoiceBtn: string;
  apiKeyCardTitle: string;
  apiKeyCardDesc: string;
  manageKeyPool: string;
  connectApiKey: string;
  accountSession: string;
  logoutBtn: string;
  logoutDesc: string;

  // Language Selection Modal
  uiLanguageModalTitle: string;
  uiLanguageModalDesc: string;
  activeLanguageBadge: string;
  standardSymbolsNote: string;

  // Phase 3: Live Classroom, Whiteboard Controls & Doubts Panel
  classroomHubActive: string;
  classroomHubSubtitle: string;
  dailyMotivationalTitle: string;
  nextThoughtBtn: string;
  quickStartPrompts: string;
  clickPromptOrStart: string;
  focusAudioOn: string;
  ambientSynth: string;
  activeClassSubject: string;
  syllabusChapterReady: string;
  topicWord: string;
  completedWord: string;
  topicArchivedWord: string;
  teachingSpeedTitle: string;
  speedSlow: string;
  speedNormal: string;
  speedFast: string;
  themesCount: string;
  blackboardThemes: string;
  quickSuggestions: string;
  nonInterruptingVoice: string;
  quickDoubtQ1: string;
  quickDoubtQ2: string;
  quickDoubtQ3: string;
  quickDoubtQ4: string;

  // Phase 4: Battle Arena, Practice Exam & Quick Quiz
  peerStudyArena: string;
  challengeFriendsTitle: string;
  challengeFriendsDesc: string;
  fairPlayBadge: string;
  liveSynchronizedQuiz: string;
  createBattleRoom: string;
  createRoomDesc: string;
  hostModeBadge: string;
  roomTitleLabel: string;
  quizSyllabusBasis: string;
  uploadPdfNotes: string;
  selectChapter: string;
  questionsCountLabel: string;
  timePerQuestionLabel: string;
  scheduleAndTiming: string;
  playInstantly: string;
  lobbyOpensNow: string;
  scheduleLater: string;
  setSpecificTime: string;
  generateRoomBtn: string;
  generatingRoomBtn: string;
  joinFriendsRoom: string;
  joinFriendsRoomDesc: string;
  playerModeBadge: string;
  enterRoomCodeLabel: string;
  enterBattleLobbyBtn: string;
  connectingToLobby: string;
  battleArenaPerks: string;
  upcomingActiveRooms: string;
  noActiveRooms: string;
  noActiveRoomsDesc: string;
  liveBattleLeaderboard: string;
  realTimeBadge: string;
  switchRoom: string;
  syncingStandings: string;
  noParticipantsYet: string;
  inviteFriendsDesc: string;
  practiceQuizTab: string;
  battleArenaTab: string;
  leaderboardTab: string;
  soloMode: string;
  battleMode: string;
}

export type TranslationKey = keyof UiTranslations;
