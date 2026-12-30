const STORAGE_KEY = "soneca-pwa-state-v1";
const SYNC_META_KEY = "soneca-sync-meta-v1";
const APP_VERSION = "20261230.v4";
const SleepCalculations = window.SonecaSleepCalculations;
const AdaptiveSleep = window.SonecaAdaptiveSleep;
const BabyAge = window.SonecaBabyAge;
const MealMenu = window.SonecaMealMenu;
const FoodCatalog = window.SonecaFoodCatalog;
const MealSchedule = window.SonecaMealSchedule;
const LIVIA_VERIFIED_BIRTH_DATE = "2026-03-26";
const CIRCLE_LENGTH = 314;
const PUSH_PUBLIC_KEY_ENDPOINT = "/api/push/public-key";
const PUSH_SUBSCRIBE_ENDPOINT = "/api/push/subscribe";
const PUSH_SCHEDULE_ENDPOINT = "/api/push/schedule";
const ACTIVE_NAP_NOTICE_KEY = "soneca-active-nap-notices-v1";
const ACTIVE_NIGHT_NOTICE_KEY = "soneca-active-night-notices-v1";
const ADAPTIVE_NOTICE_KEY = "soneca-adaptive-notices-v1";
const SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzivy-gEWr6EP5a_Irttc5pM0CAB6Z2nzynH1cm48qyTsUb3pMveXGEWFODOy-Gdaq-pw/exec";
const SHEETS_SHARED_TOKEN = "sonecas";
const DEFAULT_DAY_START = "07:00";
const CYCLE_START_GRACE_MINUTES = 5;
const ACTIVE_SESSION_POLL_MS = 15000;
const SHARED_RECORDS_POLL_MS = 30000;
const ACTIVE_SESSION_REQUEST_TIMEOUT_MS = 20000;
const SHEET_READ_TIMEOUT_MS = 30000;
const ACTIVE_SESSION_CLEAR_GRACE_MS = 60000;
const ACTIVE_SESSION_LOCAL_WRITE_GRACE_MS = 15000;
const ACTIVE_NAP_MAX_AGE_MS = 6 * 60 * 60 * 1000;
const ACTIVE_NIGHT_MAX_AGE_MS = 18 * 60 * 60 * 1000;
const ACTIVE_ROUTINE_MAX_AGE_MS = 8 * 60 * 60 * 1000;
const NIGHT_PRE_START_FEEDING_GRACE_MINUTES = 90;
const EVENING_ROUTINE_MINUTES = 55;
const NIGHT_ROUTINE_NAP_CUTOFF_MINUTES = 60;
const NIGHT_ROUTINE_TRANSITION_MINUTES = 30;
const NIGHT_SLEEP_ALERT_GRACE_MINUTES = 45;

const wakeWindows = [
  { minAge: 0, maxAge: 1, min: 45, target: 60, max: 75, naps: "muitas" },
  { minAge: 2, maxAge: 2, min: 60, target: 75, max: 90, naps: "4-5" },
  { minAge: 3, maxAge: 4, min: 90, target: 105, max: 120, naps: "3-4" },
  { minAge: 5, maxAge: 6, min: 120, target: 150, max: 180, naps: "3" },
  { minAge: 7, maxAge: 8, min: 150, target: 180, max: 210, naps: "2-3" },
  { minAge: 9, maxAge: 11, min: 180, target: 210, max: 240, naps: "2" },
  { minAge: 12, maxAge: 15, min: 210, target: 240, max: 270, naps: "1-2" },
  { minAge: 16, maxAge: 24, min: 270, target: 300, max: 360, naps: "1" },
  { minAge: 25, maxAge: 36, min: 300, target: 360, max: 420, naps: "0-1" }
];

const activityCatalog = [
  {
    minAge: 0,
    maxAge: 2,
    items: [
      { area: "Motor", title: "Barriguinha no peito", time: "2-5 min", description: "Deite reclinada e coloque o bebê de barriga para baixo no seu peito para fortalecer pescoço e tronco." },
      { area: "Visual", title: "Rosto perto", time: "3 min", description: "Fique a 20-30 cm, fale devagar e mude sua expressão para ela acompanhar seu rosto." },
      { area: "Auditivo", title: "Voz de um lado", time: "3 min", description: "Chame suavemente de um lado e depois do outro, observando se ela procura o som." }
    ]
  },
  {
    minAge: 3,
    maxAge: 4,
    items: [
      { area: "Motor", title: "Barriguinha com brinquedo", time: "5-8 min", description: "Coloque um brinquedo à frente durante o tummy time para incentivar levantar a cabeça e apoiar os braços." },
      { area: "Coordenação", title: "Alcançar paninho", time: "5 min", description: "Ofereça um paninho leve próximo das mãos e espere ela tentar tocar, agarrar ou puxar." },
      { area: "Social", title: "Espelho com conversa", time: "5 min", description: "Mostre o rosto dela no espelho, sorria e nomeie expressões: feliz, surpresa, calma." },
      { area: "Linguagem", title: "Pausa para responder", time: "3-5 min", description: "Faça sons simples, pause e espere qualquer vocalização ou movimento como resposta." }
    ]
  },
  {
    minAge: 5,
    maxAge: 6,
    items: [
      { area: "Motor", title: "Rolar com apoio", time: "5 min", description: "Com ela de barriga para cima, incentive virar para o lado usando um brinquedo colorido." },
      { area: "Coordenação", title: "Troca de mãos", time: "5 min", description: "Ofereça um brinquedo leve e observe se ela leva ao centro ou tenta passar de uma mão para outra." },
      { area: "Sensorial", title: "Texturas seguras", time: "5 min", description: "Apresente tecidos diferentes, sempre limpos e grandes o suficiente para não ir inteiro à boca." }
    ]
  },
  {
    minAge: 7,
    maxAge: 9,
    items: [
      { area: "Motor", title: "Brinquedo fora do alcance", time: "5-10 min", description: "Coloque um brinquedo um pouco à frente para incentivar deslocamento, pivô ou tentativa de engatinhar." },
      { area: "Cognitivo", title: "Cadê? Achou!", time: "5 min", description: "Cubra parcialmente um brinquedo com pano e convide ela a procurar." },
      { area: "Linguagem", title: "Imitar sílabas", time: "3-5 min", description: "Repita sons como ba, ma e da, dando tempo para ela tentar responder." }
    ]
  },
  {
    minAge: 10,
    maxAge: 12,
    items: [
      { area: "Motor", title: "Apoio para ficar em pé", time: "5 min", description: "Com supervisão, deixe ela se apoiar em móvel firme e baixo, sem puxar pelos braços." },
      { area: "Cognitivo", title: "Colocar e tirar", time: "5-8 min", description: "Use potes grandes e objetos seguros para ela colocar dentro e tirar." },
      { area: "Linguagem", title: "Nomear rotina", time: "3 min", description: "Durante troca, banho ou comida, nomeie ações simples: abre, fecha, pegou, caiu." }
    ]
  },
  {
    minAge: 13,
    maxAge: 18,
    items: [
      { area: "Motor", title: "Caminho com almofadas", time: "8-10 min", description: "Monte um percurso baixo com almofadas para subir, descer e equilibrar com supervisão." },
      { area: "Cognitivo", title: "Encaixe simples", time: "5-8 min", description: "Ofereça potes, argolas ou formas grandes para testar encaixe e tentativa." },
      { area: "Social", title: "Dar e receber", time: "5 min", description: "Peça um objeto com a mão aberta, agradeça e devolva para ela repetir a troca." }
    ]
  },
  {
    minAge: 19,
    maxAge: 36,
    items: [
      { area: "Linguagem", title: "Escolha entre dois", time: "5 min", description: "Mostre duas opções e pergunte qual quer. Espere gesto, palavra ou tentativa." },
      { area: "Motor", title: "Dança com comandos", time: "5-8 min", description: "Coloque música curta e alterne comandos simples: para, gira, bate palma." },
      { area: "Cognitivo", title: "Separar por cor", time: "8 min", description: "Use objetos grandes e seguros para separar em dois grupos de cores." }
    ]
  }
];

const defaultState = {
  babyName: "",
  babyAge: 6,
  babyBirthDate: "",
  dayStart: DEFAULT_DAY_START,
  lastWake: "",
  bedtime: "19:30",
  plannedNapCount: 5,
  activeNapStart: null,
  activeNapResumeId: null,
  activeNapAwakeMinutes: 0,
  activeNapGoalDuration: 0,
  activeNightStart: null,
  activeNightId: null,
  activeNightAwakeStart: null,
  activeNightAwakenings: [],
  nightRoutineStartedAt: null,
  nightRoutineId: null,
  cycleStartAt: null,
  dayStartOverride: false,
  naps: [],
  nights: [],
  feedings: [],
  meals: [],
  mealRules: null,
  weeklyIngredients: null,
  pumpings: [],
  pumpingUses: [],
  pumpingMerges: [],
  pumpingDiscards: [],
  pumpingPlan: {
    active: false,
    targetAt: "",
    coverageHours: 8,
    mlPerFeeding: 150,
    initialStoredMl: 0,
    preferredSide: "left",
    startedAt: null,
    updatedAt: null,
    synced: true
  },
  diapers: [],
  medicationPlans: [],
  medicationDoses: [],
  tummyTimes: [],
  sleepDiary: {},
  sleepSignals: [],
  sleepNoticeLead: { ...AdaptiveSleep.DEFAULT_LEAD },
  feedingOptions: {
    breast: true,
    bottle: true,
    formula: true
  }
};

let state = loadState();
let syncMeta = loadSyncMeta();
let notificationTimers = [];
let medicationScheduleDay = dateInputValue(new Date());
let backgroundPushReady = false;
let remoteSchedulePromise = Promise.resolve();
let currentRingStartMinutes = safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60);
let currentRingEndMinutes = safeTimeToMinutes(state.bedtime, 19 * 60 + 30);
let selectedCycleDay = null;

const els = {
  cycleDaySelector: document.querySelector("#cycleDaySelector"),
  nextWindow: document.querySelector("#nextWindow"),
  nextHint: document.querySelector("#nextHint"),
  daySegments: document.querySelector("#daySegments"),
  dayMarkers: document.querySelector("#dayMarkers"),
  dayNowHand: document.querySelector("#dayNowHand"),
  dayCenterTime: document.querySelector("#dayCenterTime"),
  dayCenterLabel: document.querySelector("#dayCenterLabel"),
  dayCenterHint: document.querySelector("#dayCenterHint"),
  todayDaySleep: document.querySelector("#todayDaySleep"),
  todayNightSleep: document.querySelector("#todayNightSleep"),
  todayTotalSleep: document.querySelector("#todayTotalSleep"),
  ringDayStart: document.querySelector("#ringDayStart"),
  ringDayEnd: document.querySelector("#ringDayEnd"),
  ringCaptions: document.querySelector("#ringCaptions"),
  napForecastCard: document.querySelector("#napForecastCard"),
  napForecastLabel: document.querySelector("#napForecastLabel"),
  napForecastTime: document.querySelector("#napForecastTime"),
  napForecastNote: document.querySelector("#napForecastNote"),
  appLoadingTitle: document.querySelector("#appLoadingTitle"),
  appLoadingText: document.querySelector("#appLoadingText"),
  syncSheetData: document.querySelector("#syncSheetData"),
  assistantTopButton: document.querySelector("#assistantTopButton"),
  assistantPopover: document.querySelector("#assistantPopover"),
  adaptiveSleepTrigger: document.querySelector("#adaptiveSleepTrigger"),
  adaptiveSleepTriggerTitle: document.querySelector("#adaptiveSleepTriggerTitle"),
  adaptiveSleepTriggerHint: document.querySelector("#adaptiveSleepTriggerHint"),
  adaptiveSleepPopover: document.querySelector("#adaptiveSleepPopover"),
  stockAlertButton: document.querySelector("#stockAlertButton"),
  stockAlertPopover: document.querySelector("#stockAlertPopover"),
  stockExpiredAmount: document.querySelector("#stockExpiredAmount"),
  stockQuickDiscard: document.querySelector("#stockQuickDiscard"),
  stockQuickMessage: document.querySelector("#stockQuickMessage"),
  syncAlertDot: document.querySelector("#syncAlertDot"),
  syncCenterSheet: document.querySelector("#syncCenterSheet"),
  closeSyncCenter: document.querySelector("#closeSyncCenter"),
  syncNowButton: document.querySelector("#syncNowButton"),
  syncStatusBanner: document.querySelector("#syncStatusBanner"),
  syncStatusTitle: document.querySelector("#syncStatusTitle"),
  syncStatusText: document.querySelector("#syncStatusText"),
  syncLastSuccess: document.querySelector("#syncLastSuccess"),
  syncPendingCount: document.querySelector("#syncPendingCount"),
  syncConnection: document.querySelector("#syncConnection"),
  syncActiveTimer: document.querySelector("#syncActiveTimer"),
  syncChangesList: document.querySelector("#syncChangesList"),
  undoToast: document.querySelector("#undoToast"),
  undoToastTitle: document.querySelector("#undoToastTitle"),
  undoToastText: document.querySelector("#undoToastText"),
  undoLastAction: document.querySelector("#undoLastAction"),
  lastFeedingDock: document.querySelector("#lastFeedingDock"),
  lastFeedingSummary: document.querySelector("#lastFeedingSummary"),
  lastMealDock: document.querySelector("#lastMealDock"),
  lastMealSummary: document.querySelector("#lastMealSummary"),
  breastLeft: document.querySelector("#breastLeft"),
  breastRight: document.querySelector("#breastRight"),
  pumpingHomeCard: document.querySelector("#pumpingHomeCard"),
  pumpingHomeSummary: document.querySelector("#pumpingHomeSummary"),
  pumpingHomeAlert: document.querySelector("#pumpingHomeAlert"),
  pumpingHomeProgress: document.querySelector("#pumpingHomeProgress"),
  napDetailCard: document.querySelector("#napDetailCard"),
  dayLegend: document.querySelector("#dayLegend"),
  bedtimeSuggestion: document.querySelector("#bedtimeSuggestion"),
  bedtimeReason: document.querySelector("#bedtimeReason"),
  sleepPressureRing: document.querySelector("#sleepPressureRing"),
  sleepPressure: document.querySelector("#sleepPressure"),
  timerPanel: document.querySelector(".timer-panel"),
  napStatus: document.querySelector("#napStatus"),
  notificationState: document.querySelector("#notificationState"),
  timer: document.querySelector("#timer"),
  currentStart: document.querySelector("#currentStart"),
  currentEnd: document.querySelector("#currentEnd"),
  currentMood: document.querySelector("#currentMood"),
  openStartSheet: document.querySelector("#openStartSheet"),
  startSheet: document.querySelector("#startSheet"),
  startInfoText: document.querySelector("#startInfoText"),
  closeStartSheet: document.querySelector("#closeStartSheet"),
  napStartSheet: document.querySelector("#napStartSheet"),
  closeNapStartSheet: document.querySelector("#closeNapStartSheet"),
  napStartTime: document.querySelector("#napStartTime"),
  confirmStartNap: document.querySelector("#confirmStartNap"),
  nightTimeSheet: document.querySelector("#nightTimeSheet"),
  closeNightTimeSheet: document.querySelector("#closeNightTimeSheet"),
  nightTimeTitle: document.querySelector("#nightTimeTitle"),
  nightEventField: document.querySelector("label[for='nightEventTime']"),
  nightEventTime: document.querySelector("#nightEventTime"),
  nightEventEndPanel: document.querySelector("#nightEventEndPanel"),
  nightEventEndLabel: document.querySelector("#nightEventEndLabel"),
  nightEventEndTime: document.querySelector("#nightEventEndTime"),
  confirmNightTime: document.querySelector("#confirmNightTime"),
  nightTimeError: document.querySelector("#nightTimeError"),
  startNap: document.querySelector("#startNap"),
  endNap: document.querySelector("#endNap"),
  startNight: document.querySelector("#startNight"),
  toggleNightRoutine: document.querySelector("#toggleNightRoutine"),
  nightRoutineActionLabel: document.querySelector("#nightRoutineActionLabel"),
  endNight: document.querySelector("#endNight"),
  startNightAwake: document.querySelector("#startNightAwake"),
  endNightAwake: document.querySelector("#endNightAwake"),
  resumeNight: document.querySelector("#resumeNight"),
  openManualNap: document.querySelector("#openManualNap"),
  openManualNight: document.querySelector("#openManualNight"),
  openFeeding: document.querySelector("#openFeeding"),
  openMeal: document.querySelector("#openMeal"),
  openPumping: document.querySelector("#openPumping"),
  openDiaper: document.querySelector("#openDiaper"),
  openMedications: document.querySelector("#openMedications"),
  openTummyTime: document.querySelector("#openTummyTime"),
  openManualFeeding: document.querySelector("#openManualFeeding"),
  activeNapHint: document.querySelector("#activeNapHint"),
  babyName: document.querySelector("#babyName"),
  babyBirthDate: document.querySelector("#babyBirthDate"),
  dayStart: document.querySelector("#dayStart"),
  lastWake: document.querySelector("#lastWake"),
  bedtime: document.querySelector("#bedtime"),
  plannedNapCount: document.querySelector("#plannedNapCount"),
  sleepLeadMicro: document.querySelector("#sleepLeadMicro"),
  sleepLeadShort: document.querySelector("#sleepLeadShort"),
  sleepLeadIntermediate: document.querySelector("#sleepLeadIntermediate"),
  sleepLeadLong: document.querySelector("#sleepLeadLong"),
  feedBreastEnabled: document.querySelector("#feedBreastEnabled"),
  feedBottleEnabled: document.querySelector("#feedBottleEnabled"),
  feedFormulaEnabled: document.querySelector("#feedFormulaEnabled"),
  profileName: document.querySelector("#profileName"),
  profileMeta: document.querySelector("#profileMeta"),
  profileCardName: document.querySelector("#profileCardName"),
  profileCardMeta: document.querySelector("#profileCardMeta"),
  wakeWindowUsed: document.querySelector("#wakeWindowUsed"),
  profileAwakeTime: document.querySelector("#profileAwakeTime"),
  profileGeneralMood: document.querySelector("#profileGeneralMood"),
  profileAverageWindow: document.querySelector("#profileAverageWindow"),
  profileAssistantObservation: document.querySelector("#profileAssistantObservation"),
  napCount: document.querySelector("#napCount"),
  assistantInsight: document.querySelector("#assistantInsight"),
  adaptiveSleepSummary: document.querySelector("#adaptiveSleepSummary"),
  openSleepSignals: document.querySelector("#openSleepSignals"),
  sleepSignalsSheet: document.querySelector("#sleepSignalsSheet"),
  closeSleepSignals: document.querySelector("#closeSleepSignals"),
  saveSleepSignals: document.querySelector("#saveSleepSignals"),
  sleepSignalOther: document.querySelector("#sleepSignalOther"),
  sleepSignalResponse: document.querySelector("#sleepSignalResponse"),
  toggleAssistantDetails: document.querySelector("#toggleAssistantDetails"),
  assistantDetails: document.querySelector("#assistantDetails"),
  notificationHelpText: document.querySelector("#notificationHelpText"),
  notificationHelpStatus: document.querySelector("#notificationHelpStatus"),
  history: document.querySelector("#history"),
  historyDate: document.querySelector("#historyDate"),
  todayHistory: document.querySelector("#todayHistory"),
  requestNotifications: document.querySelector("#requestNotifications"),
  clearHistory: document.querySelector("#clearHistory"),
  profileMenu: document.querySelector("#profileMenu"),
  historyMenu: document.querySelector("#historyMenu"),
  diaryMenu: document.querySelector("#diaryMenu"),
  activitiesMenu: document.querySelector("#activitiesMenu"),
  reportMenu: document.querySelector("#reportMenu"),
  profileSheet: document.querySelector("#profileSheet"),
  closeProfile: document.querySelector("#closeProfile"),
  historySheet: document.querySelector("#historySheet"),
  closeHistory: document.querySelector("#closeHistory"),
  diarySheet: document.querySelector("#diarySheet"),
  closeDiary: document.querySelector("#closeDiary"),
  sleepDiaryList: document.querySelector("#sleepDiaryList"),
  diaryStats: document.querySelector("#diaryStats"),
  diaryTips: document.querySelector("#diaryTips"),
  activitiesSheet: document.querySelector("#activitiesSheet"),
  closeActivities: document.querySelector("#closeActivities"),
  activityAgeLabel: document.querySelector("#activityAgeLabel"),
  activityList: document.querySelector("#activityList"),
  reportSheet: document.querySelector("#reportSheet"),
  closeReport: document.querySelector("#closeReport"),
  avgNapCount: document.querySelector("#avgNapCount"),
  avgDaySleep: document.querySelector("#avgDaySleep"),
  avgNightSleep: document.querySelector("#avgNightSleep"),
  avgTotalSleep: document.querySelector("#avgTotalSleep"),
  avgFeedingCount: document.querySelector("#avgFeedingCount"),
  avgDayAwake: document.querySelector("#avgDayAwake"),
  avgWakeWindowReal: document.querySelector("#avgWakeWindowReal"),
  avgSleepLatencyReport: document.querySelector("#avgSleepLatencyReport"),
  wakeMoodReport: document.querySelector("#wakeMoodReport"),
  avgLastWindowBeforeNight: document.querySelector("#avgLastWindowBeforeNight"),
  avgNightWakeCount: document.querySelector("#avgNightWakeCount"),
  avgNapGoal: document.querySelector("#avgNapGoal"),
  avgDiaperCount: document.querySelector("#avgDiaperCount"),
  avgPoopCount: document.querySelector("#avgPoopCount"),
  avgPeeOnlyCount: document.querySelector("#avgPeeOnlyCount"),
  avgPoopOnlyCount: document.querySelector("#avgPoopOnlyCount"),
  avgBothDiaperCount: document.querySelector("#avgBothDiaperCount"),
  reportReading: document.querySelector("#reportReading"),
  reportReadingTitle: document.querySelector("#reportReadingTitle"),
  reportReadingCopy: document.querySelector("#reportReadingCopy"),
  reportComparisonLabel: document.querySelector("#reportComparisonLabel"),
  reportTrendGrid: document.querySelector("#reportTrendGrid"),
  reportCharts: document.querySelector("#reportCharts"),
  reportSummary: document.querySelector("#reportSummary"),
  reportWeekLabel: document.querySelector("#reportWeekLabel"),
  reportFilter: document.querySelector("#reportFilter"),
  reportDate: document.querySelector("#reportDate"),
  previousWeek: document.querySelector("#previousWeek"),
  currentWeek: document.querySelector("#currentWeek"),
  nextWeek: document.querySelector("#nextWeek"),
  profilePanel: document.querySelector("#profilePanel"),
  mealRulesSummary: document.querySelector("#mealRulesSummary"),
  mealRulesStatus: document.querySelector("#mealRulesStatus"),
  mealActiveMorningSnack: document.querySelector("#mealActiveMorningSnack"),
  mealActiveLunch: document.querySelector("#mealActiveLunch"),
  mealActiveAfternoonSnack: document.querySelector("#mealActiveAfternoonSnack"),
  mealActiveDinner: document.querySelector("#mealActiveDinner"),
  mealCountVegetables: document.querySelector("#mealCountVegetables"),
  mealCountProteins: document.querySelector("#mealCountProteins"),
  mealCountGreens: document.querySelector("#mealCountGreens"),
  mealCountGrains: document.querySelector("#mealCountGrains"),
  mealCountBeans: document.querySelector("#mealCountBeans"),
  mealCountFruits: document.querySelector("#mealCountFruits"),
  mealRotateEffects: document.querySelector("#mealRotateEffects"),
  mealMondayEffect: document.querySelector("#mealMondayEffect"),
  mealRestrictedFoods: document.querySelector("#mealRestrictedFoods"),
  saveMealRules: document.querySelector("#saveMealRules"),
  weeklyIngredientsDetails: document.querySelector("#weeklyIngredientsDetails"),
  weeklyIngredientsWeek: document.querySelector("#weeklyIngredientsWeek"),
  weeklyFruits: document.querySelector("#weeklyFruits"),
  weeklyProteins: document.querySelector("#weeklyProteins"),
  weeklyGrains: document.querySelector("#weeklyGrains"),
  weeklyBeans: document.querySelector("#weeklyBeans"),
  weeklyVegetables: document.querySelector("#weeklyVegetables"),
  weeklyGreens: document.querySelector("#weeklyGreens"),
  weeklyIngredientEffects: document.querySelector("#weeklyIngredientEffects"),
  weeklyShoppingList: document.querySelector("#weeklyShoppingList"),
  weeklyShoppingCount: document.querySelector("#weeklyShoppingCount"),
  saveWeeklyIngredients: document.querySelector("#saveWeeklyIngredients"),
  weeklyIngredientsStatus: document.querySelector("#weeklyIngredientsStatus"),
  profileSheetMount: document.querySelector("#profileSheetMount"),
  installHelp: document.querySelector("#installHelp"),
  installSheet: document.querySelector("#installSheet"),
  closeInstall: document.querySelector("#closeInstall"),
  installedAppVersion: document.querySelector("#installedAppVersion"),
  appUpdateStatus: document.querySelector("#appUpdateStatus"),
  installAppButton: document.querySelector("#installAppButton"),
  updateAppButton: document.querySelector("#updateAppButton"),
  checkAppUpdate: document.querySelector("#checkAppUpdate"),
  appUpdateToast: document.querySelector("#appUpdateToast"),
  updateAppToastButton: document.querySelector("#updateAppToastButton"),
  moodSheet: document.querySelector("#moodSheet"),
  closeMood: document.querySelector("#closeMood"),
  skipMood: document.querySelector("#skipMood"),
  manualNapSheet: document.querySelector("#manualNapSheet"),
  closeManualNap: document.querySelector("#closeManualNap"),
  manualStart: document.querySelector("#manualStart"),
  manualEnd: document.querySelector("#manualEnd"),
  manualTitle: document.querySelector("#manualTitle"),
  manualMoodOptions: document.querySelector("#manualMoodOptions"),
  saveManualNap: document.querySelector("#saveManualNap"),
  manualNapError: document.querySelector("#manualNapError"),
  feedingSheet: document.querySelector("#feedingSheet"),
  closeFeeding: document.querySelector("#closeFeeding"),
  feedingTitle: document.querySelector("#feedingTitle"),
  feedingTime: document.querySelector("#feedingTime"),
  feedingType: document.querySelector("#feedingType"),
  feedingTypeGroup: document.querySelector("#feedingTypeGroup"),
  feedingSideGroup: document.querySelector("#feedingSideGroup"),
  feedingPumpOtherOption: document.querySelector("#feedingPumpOtherOption"),
  feedingPumpOtherSide: document.querySelector("#feedingPumpOtherSide"),
  feedingNote: document.querySelector("#feedingNote"),
  saveFeeding: document.querySelector("#saveFeeding"),
  feedingError: document.querySelector("#feedingError"),
  mealSheet: document.querySelector("#mealSheet"),
  mealFormCard: document.querySelector("#mealFormCard"),
  foodCatalogCard: document.querySelector("#foodCatalogCard"),
  openFoodCatalog: document.querySelector("#openFoodCatalog"),
  closeFoodCatalog: document.querySelector("#closeFoodCatalog"),
  backToMeal: document.querySelector("#backToMeal"),
  foodCatalogSearch: document.querySelector("#foodCatalogSearch"),
  foodCatalogCategory: document.querySelector("#foodCatalogCategory"),
  foodCatalogCount: document.querySelector("#foodCatalogCount"),
  foodCatalogList: document.querySelector("#foodCatalogList"),
  mealScheduleList: document.querySelector("#mealScheduleList"),
  mealScheduleNote: document.querySelector("#mealScheduleNote"),
  mealNutritionContent: document.querySelector("#mealNutritionContent"),
  closeMeal: document.querySelector("#closeMeal"),
  mealTime: document.querySelector("#mealTime"),
  mealType: document.querySelector("#mealType"),
  mealSuggestionsTitle: document.querySelector("#mealSuggestionsTitle"),
  mealFood: document.querySelector("#mealFood"),
  mealSuggestions: document.querySelector("#mealSuggestions"),
  mealSuggestionsHint: document.querySelector("#mealSuggestionsHint"),
  mealOtherField: document.querySelector("#mealOtherField"),
  editWeeklyIngredients: document.querySelector("#editWeeklyIngredients"),
  mealWater: document.querySelector("#mealWater"),
  saveMeal: document.querySelector("#saveMeal"),
  mealError: document.querySelector("#mealError"),
  pumpingSheet: document.querySelector("#pumpingSheet"),
  closePumping: document.querySelector("#closePumping"),
  pumpingActive: document.querySelector("#pumpingActive"),
  pumpingTargetAt: document.querySelector("#pumpingTargetAt"),
  pumpingCoverageHours: document.querySelector("#pumpingCoverageHours"),
  pumpingMlPerFeeding: document.querySelector("#pumpingMlPerFeeding"),
  pumpingInitialStored: document.querySelector("#pumpingInitialStored"),
  savePumpingPlan: document.querySelector("#savePumpingPlan"),
  pumpingProgressRing: document.querySelector("#pumpingProgressRing"),
  pumpingStoredMl: document.querySelector("#pumpingStoredMl"),
  pumpingTotalTarget: document.querySelector("#pumpingTotalTarget"),
  pumpingRemainingMl: document.querySelector("#pumpingRemainingMl"),
  pumpingRemainingSuffix: document.querySelector("#pumpingRemainingSuffix"),
  pumpingTargetDate: document.querySelector("#pumpingTargetDate"),
  pumpingDailyTarget: document.querySelector("#pumpingDailyTarget"),
  pumpingFormula: document.querySelector("#pumpingFormula"),
  pumpingLeftCard: document.querySelector("#pumpingLeftCard"),
  pumpingRightCard: document.querySelector("#pumpingRightCard"),
  pumpingLeftMl: document.querySelector("#pumpingLeftMl"),
  pumpingRightMl: document.querySelector("#pumpingRightMl"),
  pumpingLeftFill: document.querySelector("#pumpingLeftFill"),
  pumpingRightFill: document.querySelector("#pumpingRightFill"),
  pumpingLeftTarget: document.querySelector("#pumpingLeftTarget"),
  pumpingRightTarget: document.querySelector("#pumpingRightTarget"),
  pumpingLeftSessions: document.querySelector("#pumpingLeftSessions"),
  pumpingRightSessions: document.querySelector("#pumpingRightSessions"),
  pumpingLeftBadge: document.querySelector("#pumpingLeftBadge"),
  pumpingRightBadge: document.querySelector("#pumpingRightBadge"),
  pumpingOpportunityText: document.querySelector("#pumpingOpportunityText"),
  pumpingTime: document.querySelector("#pumpingTime"),
  pumpingSideGroup: document.querySelector("#pumpingSideGroup"),
  pumpingAmount: document.querySelector("#pumpingAmount"),
  savePumping: document.querySelector("#savePumping"),
  pumpingError: document.querySelector("#pumpingError"),
  stockPotsList: document.querySelector("#stockPotsList"),
  stockSummaryMl: document.querySelector("#stockSummaryMl"),
  stockSummaryDetail: document.querySelector("#stockSummaryDetail"),
  stockPotsMessage: document.querySelector("#stockPotsMessage"),
  stockExpiredAlert: document.querySelector("#stockExpiredAlert"),
  stockExpiredAlertText: document.querySelector("#stockExpiredAlertText"),
  discardExpiredStock: document.querySelector("#discardExpiredStock"),
  pumpingAvailableMl: document.querySelector("#pumpingAvailableMl"),
  openPumpingUse: document.querySelector("#openPumpingUse"),
  pumpingUsePanel: document.querySelector("#pumpingUsePanel"),
  pumpingUseStatus: document.querySelector("#pumpingUseStatus"),
  pumpingUseNowLabel: document.querySelector("#pumpingUseNowLabel"),
  changePumpingUseTime: document.querySelector("#changePumpingUseTime"),
  pumpingUseTimeWrap: document.querySelector("#pumpingUseTimeWrap"),
  pumpingUseTime: document.querySelector("#pumpingUseTime"),
  pumpingUseAmount: document.querySelector("#pumpingUseAmount"),
  savePumpingUse: document.querySelector("#savePumpingUse"),
  useAllPumpingStock: document.querySelector("#useAllPumpingStock"),
  pumpingUseError: document.querySelector("#pumpingUseError"),
  pumpingHistory: document.querySelector("#pumpingHistory"),
  diaperSheet: document.querySelector("#diaperSheet"),
  medicationSheet: document.querySelector("#medicationSheet"),
  closeMedications: document.querySelector("#closeMedications"),
  enableMedicationNotifications: document.querySelector("#enableMedicationNotifications"),
  medicationToday: document.querySelector("#medicationToday"),
  medicationPlans: document.querySelector("#medicationPlans"),
  medicationHistory: document.querySelector("#medicationHistory"),
  medicationForm: document.querySelector("#medicationForm"),
  medicationFormDetails: document.querySelector("#medicationFormDetails"),
  medicationFormTitle: document.querySelector("#medicationFormTitle"),
  medicationEditId: document.querySelector("#medicationEditId"),
  medicationName: document.querySelector("#medicationName"),
  medicationAmount: document.querySelector("#medicationAmount"),
  medicationSchedule: document.querySelector("#medicationSchedule"),
  medicationTimeWrap: document.querySelector("#medicationTimeWrap"),
  medicationTime: document.querySelector("#medicationTime"),
  medicationStart: document.querySelector("#medicationStart"),
  medicationEnd: document.querySelector("#medicationEnd"),
  medicationNote: document.querySelector("#medicationNote"),
  medicationMessage: document.querySelector("#medicationMessage"),
  cancelMedicationEdit: document.querySelector("#cancelMedicationEdit"),
  closeDiaper: document.querySelector("#closeDiaper"),
  diaperTime: document.querySelector("#diaperTime"),
  tummyTimeSheet: document.querySelector("#tummyTimeSheet"),
  closeTummyTime: document.querySelector("#closeTummyTime"),
  tummyTimeAt: document.querySelector("#tummyTimeAt"),
  tummyTimeDuration: document.querySelector("#tummyTimeDuration"),
  saveTummyTime: document.querySelector("#saveTummyTime"),
  diaperTypeGroup: document.querySelector("#diaperTypeGroup"),
  saveDiaper: document.querySelector("#saveDiaper"),
  diaperError: document.querySelector("#diaperError")
};

let manualMood = "";
let manualRecordType = "nap";
let nightEventMode = "";
let reportWeekStart = startOfWeek(new Date());
let selectedFeedSide = "left";
let feedingSheetSupport = null;
let mealSheetSupport = null;
let weeklyIngredientsEditing = false;
let weeklyIngredientsSyncPromise = null;
let mealRulesEditing = false;
let mealRulesSyncPromise = null;
let pumpingSheetSupport = null;
let pumpingUseSheetSupport = null;
let pumpingMergeSheetSupport = null;
let pumpingDiscardSheetSupport = null;
let draggingStockPot = null;
let stockUseAllSelected = false;
let pumpingUseInFlight = false;
let stockMergeInFlight = false;
let stockDiscardInFlight = false;
let selectedPumpingSide = "left";
let diaperSheetSupport = null;
let tummyTimeSheetSupport = null;
let sleepDiarySheetSupport = null;
let sleepSignalsSheetSupport = null;
let selectedDiaperType = "pee";
let activeSessionSheetSupport = null;
let activeSessionPollInFlight = false;
let activeSessionPollPromise = null;
let confirmedSharedSession = null;
let sharedSessionChecked = false;
let sharedSessionCheckFailed = false;
let sharedRecordsPollInFlight = false;
let sleepRecordsReadPromise = null;
let pendingRecordsSyncPromise = null;
let lastActiveSessionWriteAt = 0;
let pendingLocalActiveSession = null;
let activeSessionWriteGeneration = 0;
let isInitialLoading = true;
let manualSheetSyncInFlight = false;
let pendingUndoAction = null;
let undoToastTimer = null;
let deferredInstallPrompt = null;
let appServiceWorkerRegistration = null;
let waitingServiceWorker = null;
let serviceWorkerReloading = false;
const recentlyClosedActiveSessions = new Map();

init();

function init() {
  const versionLabel = document.querySelector("#appVersion");
  if (versionLabel) versionLabel.textContent = APP_VERSION;
  if (els.installedAppVersion) els.installedAppVersion.textContent = APP_VERSION;
  document.body.classList.add("is-loading");
  mountProfilePanel();
  hydrateForm();
  bindEvents();
  registerServiceWorker();
  updateNotificationState();
  render();
  renderSyncCenter();
  startInitialDataLoad();
  setInterval(renderLiveTick, 1000);
  setInterval(loadActiveSessionFromSheet, ACTIVE_SESSION_POLL_MS);
  setInterval(refreshSharedRecordsNow, SHARED_RECORDS_POLL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshActiveSessionNow();
  });
  window.addEventListener("focus", refreshActiveSessionNow);
  window.addEventListener("pageshow", refreshActiveSessionNow);
  window.addEventListener("online", () => {
    renderSyncCenter();
    refreshActiveSessionNow();
    restoreBackgroundPush();
  });
  window.addEventListener("offline", renderSyncCenter);
}

async function startInitialDataLoad() {
  setHint("Verificando se existe timer ativo em outro aparelho...");
  await withTimeout(loadActiveSessionFromSheet(), 4500);
  isInitialLoading = false;
  document.body.classList.remove("is-loading");
  render();
  scheduleCurrentNotifications();
  restoreBackgroundPush();
  scheduleActiveSessionReadRetry();
  loadFromSheet()
    .then(async (sheetResult) => {
      const activeResult = await loadActiveSessionFromSheet();
      await syncPendingAfterInitialLoad();
      if (!sheetResult.errors.length && !activeResult?.error) {
        markSyncSuccess("Dados conferidos automaticamente com a planilha.");
      } else {
        markSyncWarning("Alguns dados não puderam ser conferidos agora.");
      }
    })
    .catch(async () => {
      await syncPendingAfterInitialLoad();
      markSyncError("Não foi possível concluir a sincronização inicial.");
    });
}

function refreshActiveSessionNow() {
  if (isInitialLoading) return;
  loadActiveSessionFromSheet();
  refreshSharedRecordsNow();
}

async function refreshSharedRecordsNow() {
  if (isInitialLoading || sharedRecordsPollInFlight) return;
  sharedRecordsPollInFlight = true;
  const beforeRecords = sharedRecordSnapshot();
  try {
    const [sleepLoad, feedingLoad, mealLoad, tummyLoad, pumpingLoad, medicationLoad] = await Promise.allSettled([
      loadNapsFromSheet({ deferRender: true }),
      loadFeedingsFromSheet({ deferRender: true }),
      loadMealsFromSheet({ deferRender: true }),
      loadTummyTimesFromSheet({ deferRender: true }),
      loadPumpingsFromSheet({ deferRender: true }),
      loadMedicationsFromSheet()
    ]);
    await Promise.all([loadWeeklyIngredientsFromSheet(), loadMealRulesFromSheet()]);
    await Promise.all([syncWeeklyIngredientsToSheet(), syncMealRulesToSheet()]);
    const loadedSleep = sleepLoad.status === "fulfilled" ? sleepLoad.value : null;
    const loadedFeedings = feedingLoad.status === "fulfilled" ? feedingLoad.value : null;
    const loadedMeals = mealLoad.status === "fulfilled" ? mealLoad.value : null;
    const loadedTummyTimes = tummyLoad.status === "fulfilled" ? tummyLoad.value : null;
    const loadedPumpings = pumpingLoad.status === "fulfilled" ? pumpingLoad.value : null;
    const loadedMedications = medicationLoad.status === "fulfilled" ? medicationLoad.value : null;
    if (loadedSleep?.changed || loadedFeedings?.changed || loadedMeals?.changed || loadedTummyTimes?.changed || loadedPumpings?.changed || loadedMedications?.changed) {
      saveState();
      render();
      if (loadedMedications?.changed) scheduleCurrentNotifications();
      const received = receivedSyncChanges(beforeRecords);
      if (received.length) rememberSyncChanges(received);
      if (loadedSleep?.error) markSyncWarning("Registros de sono não puderam ser conferidos agora.");
      else markSyncSuccess(received.length
        ? `${received.length} alteração(ões) recebida(s) automaticamente.`
        : "Dados compartilhados conferidos automaticamente.");
    } else if (loadedSleep?.error) {
      markSyncWarning("Registros de sono não puderam ser conferidos agora.");
    }
  } finally {
    sharedRecordsPollInFlight = false;
  }
}

async function refreshBeforeNightAwakeAction() {
  await refreshBeforeTimerAction();
}

async function refreshBeforeTimerAction(options = {}) {
  showActionLoading("Conferindo timer", "Consultando sonecas e sono noturno na planilha...");
  try {
    const activeSessionResult = options.requireActiveSession
      ? await loadActiveSessionFromSheet()
      : await withTimeout(loadActiveSessionFromSheet(), 2500);
    if (options.requireActiveSession && SHEETS_WEB_APP_URL
      && (!activeSessionResult?.supported || activeSessionResult.error)) {
      setHint("Não consegui conferir a pausa da soneca na planilha. Tente encerrar novamente após a sincronização.");
      return { ok: false };
    }
    if (state.activeNapStart || state.activeNightStart) {
      await withTimeout(loadNapsFromSheet({ deferRender: true }), 3500);
      clearLocalActiveSessionIfCompleted();
    }
    return { ok: true };
  } finally {
    hideActionLoading();
  }
}

function scheduleActiveSessionReadRetry(delaysMs = [1200, 3500, 7000]) {
  delaysMs.forEach((delayMs) => {
    window.setTimeout(() => {
      if (!isInitialLoading) loadActiveSessionFromSheet();
    }, delayMs);
  });
}

function withTimeout(promise, timeoutMs) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(resolve, timeoutMs))
  ]);
}

function hydrateForm() {
  repairDayStartIfItHidesTodayNaps();
  applyLastWakeFromLatestNap();
  els.babyName.value = state.babyName;
  els.babyBirthDate.value = state.babyBirthDate || "";
  els.dayStart.value = state.dayStart || DEFAULT_DAY_START;
  els.lastWake.value = state.lastWake || minutesToTime(nowMinutes());
  els.bedtime.value = state.bedtime;
  els.plannedNapCount.value = String(state.plannedNapCount || defaultState.plannedNapCount);
  els.sleepLeadMicro.value = state.sleepNoticeLead.micro;
  els.sleepLeadShort.value = state.sleepNoticeLead.short;
  els.sleepLeadIntermediate.value = state.sleepNoticeLead.intermediate;
  els.sleepLeadLong.value = state.sleepNoticeLead.long;
  hydrateFeedingOptions();
  renderMealRules();
  renderWeeklyIngredients();
  renderMealTypeOptions();
  if (!els.historyDate.value) {
    els.historyDate.value = dateInputValue(new Date());
  }
  if (!state.dayStart) {
    state.dayStart = DEFAULT_DAY_START;
  }
  if (!state.lastWake) {
    state.lastWake = els.lastWake.value;
  }
  saveState();
}

function repairDayStartIfItHidesTodayNaps() {
  if (!state.dayStart || !state.naps.length) return;

  const calendarNaps = calendarDayNaps();
  if (!calendarNaps.length) return;

  const currentDayStart = state.dayStart;
  const visibleWithCurrentStart = operationalDayNaps();
  if (visibleWithCurrentStart.length >= calendarNaps.length) return;

  state.dayStart = DEFAULT_DAY_START;
  state.naps = state.naps.map((nap) => (
    nap.dayStart === currentDayStart ? { ...nap, dayStart: DEFAULT_DAY_START } : nap
  ));
}

function bindEvents() {
  if (els.syncSheetData) {
    els.syncSheetData.addEventListener("click", () => { toggleTopPopover(null); toggleSyncCenter(true); });
  }
  els.assistantTopButton?.addEventListener("click", () => toggleTopPopover("assistant"));
  els.stockAlertButton?.addEventListener("click", () => toggleTopPopover("stock"));
  els.napForecastCard?.addEventListener("click", () => toggleTopPopover("adaptiveSleep"));
  els.adaptiveSleepTrigger?.addEventListener("click", () => toggleTopPopover("adaptiveSleep"));
  document.querySelectorAll("[data-close-top-popover]").forEach((button) => button.addEventListener("click", () => toggleTopPopover(null)));
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".top-action-buttons, .top-popover, .adaptive-sleep-trigger, .nap-forecast-compact")) toggleTopPopover(null);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleTopPopover(null);
  });
  els.closeSyncCenter?.addEventListener("click", () => toggleSyncCenter(false));
  els.syncNowButton?.addEventListener("click", syncSheetDataManually);
  els.toggleAssistantDetails?.addEventListener("click", toggleAssistantCalculationDetails);
  els.openSleepSignals?.addEventListener("click", () => setSheetOpen(els.sleepSignalsSheet, true));
  els.closeSleepSignals?.addEventListener("click", () => setSheetOpen(els.sleepSignalsSheet, false));
  els.saveSleepSignals?.addEventListener("click", saveSleepSignals);
  els.undoLastAction?.addEventListener("click", undoLastDeletedRecord);
  ["input", "change"].forEach((eventName) => {
    els.babyName.addEventListener(eventName, updateProfile);
    els.babyBirthDate.addEventListener(eventName, updateProfile);
    els.dayStart.addEventListener(eventName, updateProfile);
    els.lastWake.addEventListener(eventName, updateProfile);
    els.bedtime.addEventListener(eventName, updateProfile);
    els.plannedNapCount.addEventListener(eventName, updateProfile);
  });
  [els.feedBreastEnabled, els.feedBottleEnabled, els.feedFormulaEnabled].forEach((input) => {
    input.addEventListener("change", updateFeedingOptions);
  });
  [els.sleepLeadMicro, els.sleepLeadShort, els.sleepLeadIntermediate, els.sleepLeadLong]
    .forEach((input) => input.addEventListener("change", updateSleepNoticeLead));

  els.openStartSheet.addEventListener("click", () => toggleStartSheet(true));
  els.openMedications?.addEventListener("click", () => {
    toggleStartSheet(false);
    els.medicationStart.value = dateInputValue(new Date());
    setSheetOpen(els.medicationSheet, true);
    renderMedications();
  });
  els.closeMedications?.addEventListener("click", () => setSheetOpen(els.medicationSheet, false));
  els.enableMedicationNotifications?.addEventListener("click", requestNotificationPermission);
  els.medicationSchedule?.addEventListener("change", () => {
    els.medicationTimeWrap.hidden = els.medicationSchedule.value === "routine";
  });
  els.medicationForm?.addEventListener("submit", saveMedicationPlan);
  els.cancelMedicationEdit?.addEventListener("click", resetMedicationForm);
  els.medicationToday?.addEventListener("click", handleMedicationAction);
  els.medicationPlans?.addEventListener("click", handleMedicationAction);
  els.closeStartSheet.addEventListener("click", () => toggleStartSheet(false));
  els.startSheet.addEventListener("click", handleStartActionInfoClick, true);
  if (els.napStartTime) {
    ["click", "pointerdown", "touchstart"].forEach((eventName) => {
      els.napStartTime.addEventListener(eventName, (event) => event.stopPropagation());
    });
  }
  els.startNap.addEventListener("click", () => toggleNapStartSheet(true));
  els.closeNapStartSheet.addEventListener("click", () => toggleNapStartSheet(false));
  els.confirmStartNap.addEventListener("click", () => startNap());
  els.closeNightTimeSheet.addEventListener("click", () => toggleNightTimeSheet(false));
  els.confirmNightTime.addEventListener("click", confirmNightTime);
  els.endNap.addEventListener("click", async () => {
    toggleStartSheet(false);
    await refreshBeforeTimerAction();
    if (!state.activeNapStart) {
      setHint("Essa soneca ja foi encerrada em outro aparelho.");
      render();
      return;
    }
    toggleMoodSheet(true);
  });
  els.startNight.addEventListener("click", () => {
    toggleStartSheet(false);
    openNightTimeSheet("startNight");
  });
  els.toggleNightRoutine?.addEventListener("click", toggleNightRoutine);
  els.endNight.addEventListener("click", () => {
    toggleStartSheet(false);
    openNightTimeSheet("endNight");
  });
  els.startNightAwake.addEventListener("click", async () => {
    toggleStartSheet(false);
    await refreshBeforeNightAwakeAction();
    if (!state.activeNightStart) {
      setHint("Sono noturno nao esta ativo neste aparelho. Atualize e tente novamente.");
      return;
    }
    openNightTimeSheet(state.activeNightAwakeStart ? "pastAwake" : "startAwake");
  });
  els.endNightAwake.addEventListener("click", async () => {
    toggleStartSheet(false);
    await refreshBeforeTimerAction();
    if (!state.activeNightAwakeStart) {
      setHint("Esse despertar ja foi finalizado em outro aparelho.");
      render();
      return;
    }
    openNightTimeSheet("endAwake");
  });
  els.resumeNight.addEventListener("click", async () => {
    toggleStartSheet(false);
    await resumeClosedNightSleep();
  });
  els.openManualNap.addEventListener("click", () => {
    toggleStartSheet(false);
    openManualRecordSheet("nap");
  });
  els.openManualNight.addEventListener("click", () => {
    toggleStartSheet(false);
    openManualRecordSheet("night");
  });
  els.openFeeding.addEventListener("click", () => {
    toggleStartSheet(false);
    openFeedingSheet(false);
  });
  els.openMeal.addEventListener("click", () => {
    toggleStartSheet(false);
    openMealSheet();
  });
  els.openPumping?.addEventListener("click", () => {
    toggleStartSheet(false);
    togglePumpingSheet(true);
  });
  els.pumpingHomeCard?.addEventListener("click", () => togglePumpingSheet(true));
  els.openDiaper.addEventListener("click", () => {
    toggleStartSheet(false);
    openDiaperSheet();
  });
  if (els.openTummyTime) {
    els.openTummyTime.addEventListener("click", () => {
      toggleStartSheet(false);
      openTummyTimeSheet();
    });
  }
  if (els.openManualFeeding) {
    els.openManualFeeding.addEventListener("click", () => openFeedingSheet(true));
  }
  if (els.lastFeedingDock) {
    els.lastFeedingDock.addEventListener("click", () => openFeedingSheet(false));
  }
  els.lastMealDock?.addEventListener("click", openMealSheet);
  els.requestNotifications.addEventListener("click", requestNotificationPermission);
  els.clearHistory.addEventListener("click", clearHistory);
  els.dayMarkers.addEventListener("click", handleDayMarkerClick);
  els.cycleDaySelector?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cycle-day]");
    if (!button) return;
    selectedCycleDay = button.dataset.cycleDay === dateInputValue(new Date()) ? null : button.dataset.cycleDay;
    hideNapDetailCard();
    renderDayPlanner(calculatePrediction());
  });
  els.dayMarkers.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.closest(".day-marker-group.medication, .day-marker-group.medication-recorded")) {
      event.preventDefault();
      handleDayMarkerClick(event);
    }
  });
  els.napDetailCard.addEventListener("click", handleNapDetailCardClick);
  els.napDetailCard.addEventListener("input", updateNapDetailPreview);
  els.napDetailCard.addEventListener("change", updateNapDetailPreview);
  els.historyDate.addEventListener("change", renderHistory);
  els.todayHistory.addEventListener("click", () => {
    els.historyDate.value = dateInputValue(new Date());
    renderHistory();
  });
  els.profileMenu.addEventListener("click", () => toggleProfileSheet(true));
  els.historyMenu.addEventListener("click", () => toggleHistorySheet(true));
  els.diaryMenu.addEventListener("click", () => toggleDiarySheet(true));
  els.activitiesMenu.addEventListener("click", () => toggleActivitiesSheet(true));
  els.reportMenu.addEventListener("click", () => toggleReportSheet(true));
  els.reportFilter.addEventListener("click", handleReportFilterClick);
  els.reportDate.addEventListener("change", handleReportDateChange);
  els.installHelp.addEventListener("click", () => toggleInstallSheet(true));
  els.installAppButton?.addEventListener("click", installAppFromPrompt);
  els.updateAppButton?.addEventListener("click", applyAppUpdate);
  els.updateAppToastButton?.addEventListener("click", applyAppUpdate);
  els.checkAppUpdate?.addEventListener("click", checkForAppUpdate);
  window.addEventListener("beforeinstallprompt", handleInstallPromptAvailable);
  window.addEventListener("appinstalled", handleAppInstalled);
  els.closeProfile.addEventListener("click", () => toggleProfileSheet(false));
  els.closeHistory.addEventListener("click", () => toggleHistorySheet(false));
  els.closeDiary.addEventListener("click", () => toggleDiarySheet(false));
  els.closeActivities.addEventListener("click", () => toggleActivitiesSheet(false));
  els.closeReport.addEventListener("click", () => toggleReportSheet(false));
  els.closeInstall.addEventListener("click", () => toggleInstallSheet(false));
  els.closeMood.addEventListener("click", () => toggleMoodSheet(false));
  els.skipMood.addEventListener("click", () => completeNap(""));
  document.querySelectorAll("[data-mood]").forEach((button) => {
    button.addEventListener("click", () => completeNap(button.dataset.mood));
  });
  document.querySelectorAll("[data-manual-mood]").forEach((button) => {
    button.addEventListener("click", () => selectManualMood(button.dataset.manualMood));
  });
  els.closeManualNap.addEventListener("click", () => toggleManualNapSheet(false));
  els.saveManualNap.addEventListener("click", saveManualNap);
  els.closeFeeding.addEventListener("click", () => toggleFeedingSheet(false));
  els.saveFeeding.addEventListener("click", saveFeeding);
  els.closePumping?.addEventListener("click", () => togglePumpingSheet(false));
  els.pumpingActive?.addEventListener("change", () => {
    if (!els.pumpingActive.checked) savePumpingPlan();
  });
  els.savePumpingPlan?.addEventListener("click", savePumpingPlan);
  els.savePumping?.addEventListener("click", savePumping);
  els.stockPotsList?.addEventListener("pointerdown", startStockPotDrag);
  els.stockPotsList?.addEventListener("pointermove", moveStockPotDrag);
  els.stockPotsList?.addEventListener("pointerup", finishStockPotDrag);
  els.stockPotsList?.addEventListener("pointercancel", cancelStockPotDrag);
  els.discardExpiredStock?.addEventListener("click", discardExpiredStock);
  els.stockQuickDiscard?.addEventListener("click", discardExpiredStock);
  els.openPumpingUse?.addEventListener("click", () => togglePumpingUsePanel(els.pumpingUsePanel.hidden));
  els.changePumpingUseTime?.addEventListener("click", togglePumpingUseTime);
  els.pumpingUseTime?.addEventListener("input", renderPumpingUseControls);
  els.pumpingUsePanel?.addEventListener("click", handlePumpingUseChoice);
  els.pumpingUseAmount?.addEventListener("input", () => { stockUseAllSelected = false; renderPumpingUseControls(); });
  els.pumpingUseAmount?.addEventListener("focus", () => setTimeout(() => els.pumpingUseAmount.scrollIntoView({ block: "center", behavior: "smooth" }), 250));
  els.savePumpingUse?.addEventListener("click", () => savePumpingUse(stockUseAllSelected));
  els.pumpingSideGroup?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pumping-side]");
    if (button) selectPumpingSide(button.dataset.pumpingSide);
  });
  els.pumpingHistory?.addEventListener("click", (event) => {
    const useButton = event.target.closest("[data-delete-pumping-use]");
    if (useButton) {
      removePumpingUseRecord(useButton.dataset.deletePumpingUse);
      return;
    }
    const button = event.target.closest("[data-delete-pumping]");
    if (button) removePumpingRecord(button.dataset.deletePumping);
  });
  els.closeDiaper.addEventListener("click", () => toggleDiaperSheet(false));
  els.saveDiaper.addEventListener("click", saveDiaper);
  if (els.closeTummyTime) els.closeTummyTime.addEventListener("click", () => toggleTummyTimeSheet(false));
  if (els.saveTummyTime) els.saveTummyTime.addEventListener("click", saveTummyTime);
  els.diaperTypeGroup.addEventListener("click", handleDiaperTypeClick);
  els.sleepDiaryList.addEventListener("click", handleSleepDiaryOptionClick);
  els.sleepDiaryList.addEventListener("change", handleSleepDiaryChange);
  document.querySelectorAll("[data-feed-side]").forEach((button) => {
    button.addEventListener("click", () => selectFeedSide(button.dataset.feedSide));
  });
  els.feedingTypeGroup.addEventListener("click", handleFeedingTypeClick);
  els.installSheet.addEventListener("click", (event) => {
    if (event.target === els.installSheet) toggleInstallSheet(false);
  });
  els.syncCenterSheet?.addEventListener("click", (event) => {
    if (event.target === els.syncCenterSheet) toggleSyncCenter(false);
  });
  els.profileSheet.addEventListener("click", (event) => {
    if (event.target === els.profileSheet) toggleProfileSheet(false);
  });
  els.historySheet.addEventListener("click", (event) => {
    if (event.target === els.historySheet) toggleHistorySheet(false);
  });
  els.diarySheet.addEventListener("click", (event) => {
    if (event.target === els.diarySheet) toggleDiarySheet(false);
  });
  els.activitiesSheet.addEventListener("click", (event) => {
    if (event.target === els.activitiesSheet) toggleActivitiesSheet(false);
  });
  els.reportSheet.addEventListener("click", (event) => {
    if (event.target === els.reportSheet) toggleReportSheet(false);
  });
  els.moodSheet.addEventListener("click", (event) => {
    if (event.target === els.moodSheet) toggleMoodSheet(false);
  });
  els.startSheet.addEventListener("click", (event) => {
    if (event.target === els.startSheet) toggleStartSheet(false);
  });
  els.napStartSheet.addEventListener("click", (event) => {
    if (event.target === els.napStartSheet) toggleNapStartSheet(false);
  });
  els.nightTimeSheet.addEventListener("click", (event) => {
    if (event.target === els.nightTimeSheet) toggleNightTimeSheet(false);
  });
  els.manualNapSheet.addEventListener("click", (event) => {
    if (event.target === els.manualNapSheet) toggleManualNapSheet(false);
  });
  els.feedingSheet.addEventListener("click", (event) => {
    if (event.target === els.feedingSheet) toggleFeedingSheet(false);
  });
  els.mealSheet.addEventListener("click", (event) => {
    if (event.target === els.mealSheet) toggleMealSheet(false);
  });
  els.closeMeal.addEventListener("click", () => toggleMealSheet(false));
  els.openFoodCatalog?.addEventListener("click", openFoodCatalog);
  els.backToMeal?.addEventListener("click", backToMeal);
  els.closeFoodCatalog?.addEventListener("click", () => toggleMealSheet(false));
  els.foodCatalogSearch?.addEventListener("input", renderFoodCatalog);
  els.foodCatalogCategory?.addEventListener("change", renderFoodCatalog);
  els.saveMeal.addEventListener("click", saveMeal);
  els.mealTime.addEventListener("change", renderMealSuggestions);
  els.mealType.addEventListener("change", renderMealSuggestions);
  els.mealSuggestions.addEventListener("change", () => {
    els.mealOtherField.hidden = selectedMealOption() !== "other";
    if (!els.mealOtherField.hidden) els.mealFood.focus();
  });
  els.editWeeklyIngredients.addEventListener("click", () => {
    toggleMealSheet(false);
    toggleProfileSheet(true);
    els.weeklyIngredientsDetails.open = true;
    document.querySelector(".weekly-ingredients")?.scrollIntoView({ block: "center" });
  });
  els.saveWeeklyIngredients.addEventListener("click", saveWeeklyIngredientsFromForm);
  els.weeklyShoppingList.addEventListener("click", handleWeeklyShoppingClick);
  els.saveMealRules.addEventListener("click", saveMealRulesFromForm);
  mealRulesControls().forEach((field) => {
    field.addEventListener("input", () => {
      mealRulesEditing = true;
      els.mealRulesStatus.textContent = "Alterações não salvas.";
    });
    field.addEventListener("change", () => {
      mealRulesEditing = true;
      els.mealRulesStatus.textContent = "Alterações não salvas.";
    });
  });
  els.mealRotateEffects.addEventListener("change", () => {
    els.mealMondayEffect.disabled = !els.mealRotateEffects.checked;
  });
  [els.weeklyFruits, els.weeklyProteins, els.weeklyVegetables, els.weeklyGreens, els.weeklyGrains, els.weeklyBeans]
    .forEach((field) => field.addEventListener("input", () => {
      weeklyIngredientsEditing = true;
      els.weeklyIngredientsStatus.textContent = "Alterações não salvas.";
      renderWeeklyIngredientEffects();
      renderWeeklyShopping();
    }));
  els.weeklyIngredientEffects.addEventListener("change", () => {
    weeklyIngredientsEditing = true;
    els.weeklyIngredientsStatus.textContent = "Alterações não salvas.";
  });
  els.pumpingSheet?.addEventListener("click", (event) => {
    if (event.target === els.pumpingSheet) togglePumpingSheet(false);
  });
  els.diaperSheet.addEventListener("click", (event) => {
    if (event.target === els.diaperSheet) toggleDiaperSheet(false);
  });
  if (els.tummyTimeSheet) {
    els.tummyTimeSheet.addEventListener("click", (event) => {
      if (event.target === els.tummyTimeSheet) toggleTummyTimeSheet(false);
    });
  }
  els.history.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-nap]");
    if (button) removeNapRecord(button.dataset.deleteNap);
    const feedingButton = event.target.closest("[data-delete-feeding]");
    if (feedingButton) removeFeedingRecord(feedingButton.dataset.deleteFeeding);
    const mealButton = event.target.closest("[data-delete-meal]");
    if (mealButton) removeMealRecord(mealButton.dataset.deleteMeal);
    const diaperButton = event.target.closest("[data-delete-diaper]");
    if (diaperButton) removeDiaperRecord(diaperButton.dataset.deleteDiaper);
    const tummyButton = event.target.closest("[data-delete-tummy]");
    if (tummyButton) removeTummyTimeRecord(tummyButton.dataset.deleteTummy);
  });
}

function toggleTopPopover(which) {
  const assistant = els.assistantPopover;
  const stock = els.stockAlertPopover;
  const adaptiveSleep = els.adaptiveSleepPopover;
  const target = which === "assistant" ? assistant : which === "stock" ? stock : which === "adaptiveSleep" ? adaptiveSleep : null;
  const open = Boolean(target?.hidden);
  if (assistant) assistant.hidden = !(open && target === assistant);
  if (stock) stock.hidden = !(open && target === stock);
  if (adaptiveSleep) adaptiveSleep.hidden = !(open && target === adaptiveSleep);
  els.assistantTopButton?.setAttribute("aria-expanded", String(Boolean(assistant && !assistant.hidden)));
  els.stockAlertButton?.setAttribute("aria-expanded", String(Boolean(stock && !stock.hidden)));
  els.adaptiveSleepTrigger?.setAttribute("aria-expanded", String(Boolean(adaptiveSleep && !adaptiveSleep.hidden)));
  els.napForecastCard?.setAttribute("aria-expanded", String(Boolean(adaptiveSleep && !adaptiveSleep.hidden)));
}

async function fetchSheetJson(url, timeoutMs = SHEET_READ_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw new Error(`A planilha demorou mais de ${Math.round(timeoutMs / 1000)} segundos para responder.`);
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function handleStartActionInfoClick(event) {
  const info = event.target.closest(".action-info");
  if (!info || !els.startSheet.contains(info)) return;
  event.preventDefault();
  event.stopPropagation();
  const text = info.getAttribute("title") || "";
  if (!text || !els.startInfoText) return;
  els.startInfoText.textContent = text;
  els.startInfoText.hidden = false;
}

function mountProfilePanel() {
  if (!els.profilePanel || !els.profileSheetMount) return;
  els.profileSheetMount.appendChild(els.profilePanel);
  els.profilePanel.classList.add("is-in-sheet");
}

function updateProfile() {
  const previousDayStart = state.dayStart;
  const previousCycleStart = currentCycleStartDate();
  const nextDayStart = els.dayStart.value || DEFAULT_DAY_START;
  state.babyName = els.babyName.value.trim();
  state.babyBirthDate = els.babyBirthDate.value;
  applyVerifiedLiviaBirthDate(state);
  els.babyBirthDate.value = state.babyBirthDate || "";
  state.babyAge = currentBabyAgeMonths();
  if (nextDayStart !== previousDayStart) {
    applyDayStartOverride(nextDayStart, previousCycleStart);
  } else {
    state.dayStart = nextDayStart;
  }
  state.lastWake = els.lastWake.value;
  state.bedtime = els.bedtime.value;
  state.plannedNapCount = plannedNapCount();
  saveState();
  scheduleUpcomingNotifications();
  render();
}

function updateSleepNoticeLead() {
  const number = (input, fallback) => clamp(Math.round(Number(input.value) || fallback), 10, 90);
  state.sleepNoticeLead = {
    micro: number(els.sleepLeadMicro, 60),
    veryShort: number(els.sleepLeadShort, 45),
    short: number(els.sleepLeadShort, 45),
    intermediate: number(els.sleepLeadIntermediate, 25),
    long: number(els.sleepLeadLong, 15),
    prolonged: number(els.sleepLeadLong, 15)
  };
  [els.sleepLeadMicro, els.sleepLeadShort, els.sleepLeadIntermediate, els.sleepLeadLong]
    .forEach((input, index) => { input.value = [state.sleepNoticeLead.micro, state.sleepNoticeLead.short, state.sleepNoticeLead.intermediate, state.sleepNoticeLead.long][index]; });
  saveState();
  render();
  scheduleCurrentNotifications();
}

function applyDayStartOverride(dayStart, previousCycleStart = currentCycleStartDate()) {
  const normalized = normalizeTimeField(dayStart) || DEFAULT_DAY_START;
  state.dayStart = normalized;
  state.dayStartOverride = true;

  const base = dayStartOverrideBaseDate(previousCycleStart);
  const minutes = safeTimeToMinutes(normalized, 7 * 60);
  base.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  state.cycleStartAt = base.toISOString();

  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();
  [state.naps, state.feedings, state.diapers, state.tummyTimes].forEach((records) => {
    records.forEach((record) => {
      const at = new Date(record.start || record.at || "");
      if (!Number.isNaN(at.getTime()) && at >= previousCycleStart && at <= end) {
        record.dayStart = normalized;
      }
    });
  });
}

function dayStartOverrideBaseDate(previousCycleStart = currentCycleStartDate()) {
  if (state.activeNightStart) {
    return previousCycleStart instanceof Date && !Number.isNaN(previousCycleStart.getTime())
      ? new Date(previousCycleStart)
      : new Date();
  }
  return new Date();
}

function hydrateFeedingOptions() {
  const options = inferredFeedingOptions();
  state.feedingOptions = options;
  els.feedBreastEnabled.checked = options.breast;
  els.feedBottleEnabled.checked = options.bottle;
  els.feedFormulaEnabled.checked = options.formula;
}

function updateFeedingOptions() {
  state.feedingOptions = {
    breast: els.feedBreastEnabled.checked,
    bottle: els.feedBottleEnabled.checked,
    formula: els.feedFormulaEnabled.checked
  };

  if (!state.feedingOptions.breast && !state.feedingOptions.bottle && !state.feedingOptions.formula) {
    state.feedingOptions.breast = true;
    els.feedBreastEnabled.checked = true;
  }

  saveState();
  renderFeedingTypeOptions();
}

async function startNap() {
  await refreshBeforeTimerAction();
  if (state.activeNapStart || state.activeNightStart) return;
  toggleNapStartSheet(false);
  const informedStart = els.napStartTime?.value ? new Date(els.napStartTime.value) : null;
  const now = new Date();
  const startedAt = informedStart && !Number.isNaN(informedStart.getTime()) && informedStart <= now
    ? informedStart
    : now;
  const sessionId = newNapId(startedAt);
  state.activeNapStart = startedAt.toISOString();
  state.activeNapResumeId = sessionId;
  state.activeNapAwakeMinutes = 0;
  state.activeNapGoalDuration = 0;
  state.activeNapGoalDuration = activeNapGoalMinutes();
  state.nightRoutineStartedAt = null;
  state.nightRoutineId = null;
  clearNotificationTimers();
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveSessionWriteRetry();
  scheduleActiveNapNotifications();
  render();
}

async function startNightSleep(startedAt = new Date()) {
  await refreshBeforeTimerAction();
  if (state.activeNapStart || state.activeNightStart) return;
  state.activeNightStart = startedAt.toISOString();
  state.activeNightId = newNightId(startedAt);
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = [];
  state.nightRoutineStartedAt = null;
  state.nightRoutineId = null;
  clearNotificationTimers();
  syncRemoteNotificationScheduleAbsolute([]);
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveSessionWriteRetry();
  scheduleActiveNightNotifications();
  if (canNotify()) {
    notify("Sono noturno iniciado \ud83c\udf19", `${babyDisplayName()} dormiu! Hora de descansar \ud83d\udc9e`, "soneca-noite-iniciada");
  }
  render();
}

function nightRoutineIsActive() {
  if (!state.nightRoutineStartedAt || state.activeNightStart) return false;
  const startedAt = new Date(state.nightRoutineStartedAt);
  if (Number.isNaN(startedAt.getTime())) return false;
  const age = Date.now() - startedAt.getTime();
  return age >= -5 * 60000 && age <= 8 * 60 * 60000;
}

async function toggleNightRoutine() {
  toggleStartSheet(false);
  if (state.activeNapStart || state.activeNightStart) {
    setHint("Encerre o sono em andamento antes de alterar a rotina noturna.");
    return;
  }

  if (nightRoutineIsActive()) {
    const routineId = state.nightRoutineId;
    rememberClosedActiveSession(routineId);
    state.nightRoutineStartedAt = null;
    state.nightRoutineId = null;
    setHint("Rotina noturna cancelada. As sugestões de soneca voltaram a ser calculadas.");
    saveState();
    scheduleUpcomingNotifications();
    render();
    if (routineId) await clearActiveSessionFromSheet(routineId);
  } else {
    openNightTimeSheet("startRoutine");
  }
}

function startNightRoutine(startedAt = new Date()) {
  const age = Date.now() - startedAt.getTime();
  if (Number.isNaN(startedAt.getTime()) || age < 0 || age > 8 * 60 * 60000) {
    els.nightTimeError.textContent = "Informe um horário válido das últimas 8 horas.";
    return false;
  }
  state.nightRoutineStartedAt = startedAt.toISOString();
  state.nightRoutineId = newRoutineId(startedAt);
  if (age <= 5 * 60000 && canNotify()) {
    const day = dateInputValue(startedAt);
    state.medicationPlans.filter((plan) => plan.scheduleType === "routine" && Medications.activeOn(plan, day)
      && !state.medicationDoses.some((dose) => dose.id === Medications.doseId(plan.id, day)))
      .forEach((plan) => notify(`Lembrete: ${plan.name}`, `A rotina noturna começou. Registre ${plan.name} somente após administrar conforme orientação recebida.`, `soneca-medicamento-${plan.id}-${day}`));
  }
  setHint(`Rotina noturna iniciada às ${timeLabel(startedAt)}. Não vou sugerir novas sonecas até a hora de dormir.`);
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveSessionWriteRetry();
  scheduleUpcomingNotifications();
  render();
  return true;
}

function openNightTimeSheet(mode) {
  nightEventMode = mode;
  const titles = {
    startRoutine: "Início da rotina noturna",
    startNight: "Hora de dormir",
    endNight: "Acordou",
    startAwake: "Acordou na madrugada",
    pastAwake: "Adicionar despertar anterior",
    endAwake: "Voltou a dormir"
  };
  els.nightTimeTitle.textContent = titles[mode] || "Registrar horário";
  els.nightEventTime.value = "";
  const periodMode = mode === "startAwake" || mode === "pastAwake";
  updateNightTimeFieldLabels(mode);
  setNightEventEndVisible(periodMode);
  els.nightTimeError.textContent = nightTimeHint(mode);
  toggleNightTimeSheet(true);
}

function setNightEventEndVisible(visible) {
  if (!els.nightEventEndPanel) return;
  els.nightEventEndPanel.hidden = !visible;
  els.nightEventEndPanel.setAttribute("aria-hidden", visible ? "false" : "true");
  els.nightEventEndPanel.style.display = visible ? "" : "none";
  if (els.nightEventEndTime) {
    els.nightEventEndTime.value = "";
  }
}

function nightTimeHint(mode) {
  if (mode === "startRoutine") {
    return "Informe quando a rotina começou. Se ficar vazio, uso o horário atual.";
  }
  if (mode === "endNight") {
    return "Informe somente a hora que ela acordou. Se ficar vazio, uso o horario atual.";
  }
  if (mode === "endAwake") {
    return "Informe somente a hora que ela voltou a dormir. Se ficar vazio, uso o horario atual.";
  }
  if (mode === "pastAwake") {
    return "Informe o início e o fim do despertar anterior. O timer atual continuará em andamento.";
  }
  return "";
}

function updateNightTimeFieldLabels(mode) {
  const labels = {
    startRoutine: "Hora que a rotina começou",
    startNight: "Hora que dormiu",
    endNight: "Hora que acordou",
    startAwake: "Acordou em",
    pastAwake: "Acordou em",
    endAwake: "Voltou a dormir em"
  };
  setLabelText(els.nightEventField, labels[mode] || "Horario");
  if (els.nightEventEndLabel) {
    els.nightEventEndLabel.textContent = "Voltou a dormir em";
  }
}

function setLabelText(label, text) {
  if (!label) return;
  const textNode = Array.from(label.childNodes)
    .find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (textNode) {
    textNode.textContent = `\n          ${text}\n          `;
  }
}

async function confirmNightTime() {
  const periodMode = nightEventMode === "startAwake" || nightEventMode === "pastAwake";
  const eventAt = periodMode ? null : nightEventTimeValue();
  const awakeRange = periodMode ? nightAwakeRangeValue() : null;
  if (!eventAt && !awakeRange) return;

  if (nightEventMode === "startRoutine") {
    if (!startNightRoutine(eventAt)) return;
  } else if (nightEventMode === "startNight") {
    await startNightSleep(eventAt);
  } else if (nightEventMode === "endNight") {
    await completeNightSleep(eventAt);
  } else if (nightEventMode === "startAwake") {
    if (awakeRange.endAt) {
      recordNightAwakePeriod(awakeRange.startAt, awakeRange.endAt);
    } else {
      await startNightAwake(awakeRange.startAt);
    }
  } else if (nightEventMode === "pastAwake") {
    if (!await recordEarlierNightAwakePeriod(awakeRange.startAt, awakeRange.endAt)) return;
  } else if (nightEventMode === "endAwake") {
    await endNightAwake(eventAt);
  }

  toggleNightTimeSheet(false);
}

function nightAwakeRangeValue() {
  const startValue = els.nightEventTime?.value || "";
  const endValue = els.nightEventEndTime?.value || "";
  const activeAwakeStart = new Date(state.activeNightAwakeStart || "");
  const defaultStart = !Number.isNaN(activeAwakeStart.getTime()) ? activeAwakeStart : new Date();
  const startAt = startValue ? new Date(startValue) : defaultStart;
  const endAt = endValue ? new Date(endValue) : (nightEventMode === "endAwake" ? new Date() : null);

  if (Number.isNaN(startAt.getTime()) || (endAt && Number.isNaN(endAt.getTime()))) {
    els.nightTimeError.textContent = "Horario invalido.";
    return null;
  }
  if (startAt > new Date() || (endAt && endAt > new Date())) {
    els.nightTimeError.textContent = "O horario nao pode ser no futuro.";
    return null;
  }
  if (state.activeNightStart) {
    const nightStart = new Date(state.activeNightStart);
    if (!Number.isNaN(nightStart.getTime()) && startAt < nightStart) {
      els.nightTimeError.textContent = "O horario precisa ser depois do inicio do sono noturno.";
      return null;
    }
  }
  if (endAt && endAt <= startAt) {
    els.nightTimeError.textContent = "O fim precisa ser depois do inicio.";
    return null;
  }
  if (nightEventMode === "pastAwake") {
    const activeStart = new Date(state.activeNightAwakeStart || "");
    if (!endAt || Number.isNaN(activeStart.getTime()) || endAt > activeStart) {
      els.nightTimeError.textContent = "Informe um despertar completo que terminou antes do despertar atual.";
      return null;
    }
  }
  return { startAt, endAt };
}

function nightEventTimeValue() {
  const value = els.nightEventTime.value;
  const eventAt = value ? new Date(value) : new Date();
  if (Number.isNaN(eventAt.getTime())) {
    els.nightTimeError.textContent = "Horário inválido.";
    return null;
  }
  if (eventAt > new Date()) {
    els.nightTimeError.textContent = "O horário não pode ser no futuro.";
    return null;
  }
  if ((nightEventMode === "endNight" || nightEventMode === "startAwake" || nightEventMode === "endAwake") && state.activeNightStart) {
    const nightStart = new Date(state.activeNightStart);
    if (!Number.isNaN(nightStart.getTime()) && eventAt < nightStart) {
      els.nightTimeError.textContent = "O horário precisa ser depois do início do sono noturno.";
      return null;
    }
  }
  if (nightEventMode === "endAwake" && state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    if (!Number.isNaN(awakeStart.getTime()) && eventAt <= awakeStart) {
      els.nightTimeError.textContent = "O horário precisa ser depois que ela acordou.";
      return null;
    }
  }
  if (nightEventMode === "endNight" && state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    if (!Number.isNaN(awakeStart.getTime()) && eventAt <= awakeStart) {
      els.nightTimeError.textContent = "O horário precisa ser depois que ela acordou na madrugada.";
      return null;
    }
  }
  return eventAt;
}

async function startNightAwake(startedAt = new Date()) {
  if (!state.activeNightStart || state.activeNightAwakeStart) return;
  const localNightId = state.activeNightId;
  const localNightStart = state.activeNightStart;
  await refreshBeforeNightAwakeAction();
  if (!state.activeNightStart || state.activeNightStart !== localNightStart || state.activeNightId !== localNightId) {
    setHint("O sono noturno mudou em outro aparelho. Conferi antes de registrar o despertar.");
    render();
    return;
  }
  if (state.activeNightAwakeStart) {
    setHint(`Despertar ja registrado em outro aparelho: ${timeLabel(new Date(state.activeNightAwakeStart))}.`);
    render();
    return;
  }
  state.activeNightAwakeStart = startedAt.toISOString();
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveSessionWriteRetry();
  scheduleActiveNightNotifications();
  render();
}

async function endNightAwake(endedAt = new Date()) {
  const localNightId = state.activeNightId;
  await refreshBeforeTimerAction();
  if (!state.activeNightStart || !state.activeNightAwakeStart) {
    setHint("Esse despertar ja foi finalizado em outro aparelho.");
    render();
    return;
  }
  if (localNightId && state.activeNightId && state.activeNightId !== localNightId) {
    setHint("O sono noturno mudou em outro aparelho. Conferi antes de registrar a volta ao sono.");
    render();
    return;
  }
  const startedAt = new Date(state.activeNightAwakeStart);
  recordNightAwakePeriod(startedAt, endedAt);
}

async function recordEarlierNightAwakePeriod(startedAt, endedAt) {
  const nightId = state.activeNightId;
  const nightStartBeforeRefresh = state.activeNightStart;
  await refreshBeforeTimerAction();
  const activeStart = new Date(state.activeNightAwakeStart || "");
  const nightStart = new Date(state.activeNightStart || "");
  if (!state.activeNightStart || state.activeNightStart !== nightStartBeforeRefresh
    || (nightId && state.activeNightId && state.activeNightId !== nightId)
    || Number.isNaN(activeStart.getTime()) || startedAt < nightStart || endedAt > activeStart) {
    els.nightTimeError.textContent = "A noite mudou em outro aparelho. Confira os horários e tente novamente.";
    return false;
  }
  const overlaps = normalizeAwakenings(state.activeNightAwakenings || []).some((item) => (
    startedAt < new Date(item.end) && endedAt > new Date(item.start)
  ));
  if (overlaps) {
    els.nightTimeError.textContent = "Esse horário se sobrepõe a um despertar já registrado.";
    return false;
  }
  recordNightAwakePeriod(startedAt, endedAt, { preserveActive: true });
  return true;
}

function recordNightAwakePeriod(startedAt, endedAt = new Date(), options = {}) {
  if (!state.activeNightStart) return;
  // Despertar de madrugada ou manha cedo continua sendo noite.
  // O inicio do dia so muda quando a usuario tocar em "Acordou".
  // if (shouldTurnNightAwakeIntoDayStart(startedAt, endedAt)) {
  //   convertNightAwakeToDayStartNap(startedAt, endedAt);
  //   return;
  // }
  if (!Number.isNaN(startedAt.getTime()) && endedAt > startedAt) {
    state.activeNightAwakenings = [
      ...(state.activeNightAwakenings || []),
      { start: startedAt.toISOString(), end: endedAt.toISOString() }
    ];
  }
  if (!options.preserveActive) state.activeNightAwakeStart = null;
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveSessionWriteRetry();
  scheduleActiveNightNotifications();
  render();
}

function shouldTurnNightAwakeIntoDayStart(awakeStartedAt, sleepStartedAt) {
  if (!(awakeStartedAt instanceof Date) || !(sleepStartedAt instanceof Date)) return false;
  if (Number.isNaN(awakeStartedAt.getTime()) || Number.isNaN(sleepStartedAt.getTime()) || sleepStartedAt <= awakeStartedAt) return false;

  const awakeStartMinutes = dateToDayMinutes(awakeStartedAt);
  const awakeDuration = Math.round((sleepStartedAt - awakeStartedAt) / 60000);
  const morningStart = 5 * 60;
  const morningEnd = 10 * 60 + 30;
  return awakeStartMinutes >= morningStart && awakeStartMinutes <= morningEnd && awakeDuration >= 35;
}

function convertNightAwakeToDayStartNap(dayStartedAt, napStartedAt) {
  const nightStartedAt = new Date(state.activeNightStart);
  const nightId = state.activeNightId || newNightId(nightStartedAt);
  const awakeningsBeforeMorning = normalizeAwakenings(state.activeNightAwakenings || [])
    .filter((item) => new Date(item.end) <= dayStartedAt);

  if (!Number.isNaN(nightStartedAt.getTime()) && dayStartedAt > nightStartedAt) {
    const night = createNightRecord(nightStartedAt, dayStartedAt, awakeningsBeforeMorning, { id: nightId });
    rememberClosedActiveSession(nightId);
    addNightRecord(night);
    applyNightAsCycleStartIfLatest(night);
    syncNightToSheet(night);
    clearActiveSessionFromSheet(nightId);
  }

  state.activeNightStart = null;
  state.activeNightId = null;
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = [];
  state.activeNapStart = napStartedAt.toISOString();
  state.activeNapResumeId = newNapId(napStartedAt);
  state.activeNapAwakeMinutes = 0;
  state.activeNapGoalDuration = 0;
  state.activeNapGoalDuration = activeNapGoalMinutes();
  clearNotificationTimers();
  saveState();
  syncActiveSessionToSheet();
  scheduleActiveNapNotifications();
  setHint("Despertar da manha virou inicio do dia; a volta ao sono iniciou uma soneca.");
  render();
}

async function completeNightSleep(endedAt = new Date()) {
  const localNightId = state.activeNightId;
  await refreshBeforeTimerAction();
  if (!state.activeNightStart) {
    setHint("Esse sono noturno ja foi encerrado em outro aparelho.");
    render();
    return;
  }
  if (localNightId && state.activeNightId && state.activeNightId !== localNightId) {
    setHint("O sono noturno mudou em outro aparelho. Conferi antes de encerrar.");
    render();
    return;
  }
  const startedAt = new Date(state.activeNightStart);

  if (Number.isNaN(startedAt.getTime()) || endedAt <= startedAt) {
    if (state.activeNightId) rememberClosedActiveSession(state.activeNightId);
    state.activeNightStart = null;
    state.activeNightId = null;
    state.activeNightAwakeStart = null;
    state.activeNightAwakenings = [];
    clearActiveSessionFromSheet();
    saveState();
    render();
    return;
  }

  const activeNightId = state.activeNightId || newNightId(startedAt);
  state.activeNightId = activeNightId;
  const night = createNightRecord(startedAt, endedAt, activeNightAwakeningsUntil(endedAt), { id: activeNightId });
  rememberClosedActiveSession(activeNightId);
  addNightRecord(night);
  state.activeNightStart = null;
  state.activeNightId = null;
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = [];
  applyNightAsCycleStartIfLatest(night);
  saveState();
  clearActiveSessionFromSheet(activeNightId);
  syncNightToSheet(night);
  scheduleUpcomingNotifications();
  render();
}

async function completeNap(mood) {
  const localNapId = state.activeNapResumeId;
  const refreshResult = await refreshBeforeTimerAction({ requireActiveSession: true });
  if (!refreshResult?.ok) return;
  if (!state.activeNapStart) {
    toggleMoodSheet(false);
    setHint("Essa soneca ja foi encerrada em outro aparelho.");
    render();
    return;
  }
  if (localNapId && state.activeNapResumeId && state.activeNapResumeId !== localNapId) {
    toggleMoodSheet(false);
    setHint("A soneca ativa mudou em outro aparelho. Conferi antes de encerrar.");
    render();
    return;
  }
  const startedAt = new Date(state.activeNapStart);
  const endedAt = new Date();
  const activeNapId = state.activeNapResumeId || newNapId(startedAt);
  state.activeNapResumeId = activeNapId;
  const nap = createNapRecord(startedAt, endedAt, mood, {
    id: activeNapId,
    awakeDuration: activeNapAwakeMinutes(),
    goalDuration: state.activeNapGoalDuration
  });
  rememberClosedActiveSession(activeNapId);
  state.activeNapStart = null;
  state.activeNapResumeId = null;
  state.activeNapAwakeMinutes = 0;
  state.activeNapGoalDuration = 0;
  clearNotificationTimers();
  saveState();
  addNapRecord(nap, { sync: false });
  toggleMoodSheet(false);
  scheduleUpcomingNotifications();
  render();
  await completeActiveSessionInSheet(nap);
  render();
}

function saveManualNap() {
  const startedAt = new Date(els.manualStart.value);
  const endedAt = new Date(els.manualEnd.value);

  if (!els.manualStart.value || !els.manualEnd.value) {
    showManualError(manualRecordType === "night" ? "Informe início e fim do sono noturno." : "Informe início e fim da soneca.");
    return;
  }

  if (Number.isNaN(startedAt.getTime()) || Number.isNaN(endedAt.getTime())) {
    showManualError("Horário inválido.");
    return;
  }

  if (endedAt <= startedAt) {
    showManualError("O fim precisa ser depois do início.");
    return;
  }

  const durationMinutes = (endedAt - startedAt) / 60000;
  const maxDuration = manualRecordType === "night" ? 16 * 60 : 240;

  if (durationMinutes > maxDuration) {
    showManualError(manualRecordType === "night"
      ? "Confira os horários: o sono noturno ficou maior que 16 horas."
      : "Confira os horários: a soneca ficou maior que 4 horas."
    );
    return;
  }

  if (manualRecordType === "night") {
    const night = createNightRecord(startedAt, endedAt);
    addNightRecord(night);
    applyNightAsCycleStartIfLatest(night);
    syncNightToSheet(night);
  } else {
    const nap = createNapRecord(startedAt, endedAt, manualMood);
    addNapRecord(nap);
  }

  toggleManualNapSheet(false);
  scheduleCurrentNotifications();
  render();
}

async function resumeClosedNightSleep() {
  if (state.activeNapStart || state.activeNightStart) return;
  const night = lastClosedNightForResume();
  if (!night) {
    setHint("Nao encontrei um sono noturno recente para continuar.");
    return;
  }

  const nightEnd = new Date(night.end);
  const nightStart = new Date(night.start);
  if (Number.isNaN(nightStart.getTime()) || Number.isNaN(nightEnd.getTime())) {
    setHint("Nao consegui reabrir esse sono noturno.");
    return;
  }

  const nightId = night.id || newNightId(nightStart);
  const resumedAt = new Date();
  const awakenings = mergeAwakenings(
    night.awakenings || [],
    nightEnd < resumedAt ? [{ start: nightEnd.toISOString(), end: resumedAt.toISOString() }] : []
  );

  const deleted = await deleteNapFromSheet(nightId, { silent: true });
  if (!deleted?.ok || !deleted.deleted) {
    setHint("Não consegui reabrir a noite na planilha. O registro anterior foi preservado; tente novamente.");
    return;
  }

  state.nights = state.nights.filter((item) => napIdentity(item) !== napIdentity(night));
  state.activeNightStart = nightStart.toISOString();
  state.activeNightId = nightId;
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = awakenings;
  const previousNight = state.nights
    .slice()
    .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
  state.cycleStartAt = previousNight?.end || null;
  forgetClosedActiveSession(nightId);
  saveState();
  await syncActiveSessionToSheet({ allowReopen: true });
  if (!state.activeNightStart) {
    state.nights.unshift(night);
    state.cycleStartAt = nightEnd.toISOString();
    rememberClosedActiveSession(nightId);
    saveState();
    await syncNightToSheet(night);
    setHint("A planilha não confirmou a reabertura. Mantive o registro da noite anterior.");
    render();
    return;
  }
  scheduleActiveSessionWriteRetry();
  setHint("Sono noturno reaberto. O intervalo acordada até voltar a dormir será descontado.");
  if (typeof scheduleActiveNightNotifications === "function") scheduleActiveNightNotifications();
  render();
}

function reconcileInvalidResumedNight() {
  if (!state.activeNightStart) return false;
  const nightStart = new Date(state.activeNightStart);
  const cycleStart = new Date(state.cycleStartAt || "");
  if (Number.isNaN(nightStart.getTime()) || Number.isNaN(cycleStart.getTime())) return false;
  if (cycleStart <= nightStart || cycleStart > new Date()) return false;

  const nightId = state.activeNightId || newNightId(nightStart);
  const restoredNight = createNightRecord(
    nightStart,
    cycleStart,
    activeNightAwakeningsUntil(cycleStart),
    { id: nightId }
  );
  rememberClosedActiveSession(nightId);
  addNightRecord(restoredNight);
  state.activeNightStart = null;
  state.activeNightId = null;
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = [];
  applyNightAsCycleStartIfLatest(restoredNight);
  saveState();
  clearActiveSessionFromSheet(nightId);
  syncNightToSheet(restoredNight);
  setHint("Voltei para a concha do dia atual. A noite anterior ficou encerrada no inicio do dia.");
  return true;
}

function lastClosedNightForResume() {
  if (state.activeNapStart || state.activeNightStart) return null;
  const now = Date.now();
  return state.nights
    .slice()
    .sort((a, b) => new Date(b.end) - new Date(a.end))
    .find((night) => {
      const endedAt = new Date(night.end);
      const startedAt = new Date(night.start);
      return !Number.isNaN(startedAt.getTime())
        && !Number.isNaN(endedAt.getTime())
        && endedAt.getTime() <= now
        && now - endedAt.getTime() <= 8 * 60 * 60 * 1000
        && !hasDayRecordAfter(endedAt);
    }) || null;
}

function hasDayRecordAfter(date) {
  const time = new Date(date).getTime();
  if (!Number.isFinite(time)) return false;
  const after = (value) => {
    const recordTime = new Date(value || "").getTime();
    return Number.isFinite(recordTime) && recordTime > time + 60 * 1000;
  };

  return state.naps.some((nap) => after(nap.start) || after(nap.end))
    || state.feedings.some((feeding) => after(feeding.at))
    || state.meals.some((meal) => after(meal.at))
    || state.diapers.some((diaper) => after(diaper.at))
    || state.tummyTimes.some((item) => after(item.at));
}

function createNapRecord(startedAt, endedAt, mood, options = {}) {
  const napIndex = napIndexForStart(startedAt);
  const nightPlan = activeNapNightProtectionPlan(startedAt);
  const goalDuration = Number(options.goalDuration) || nightPlan?.goal || napGoalMinutesForIndex(napIndex);
  const grossDuration = Math.max(1, Math.round((endedAt - startedAt) / 60000));
  const awakeDuration = Math.max(0, Math.round(Number(options.awakeDuration) || 0));
  const duration = Math.max(1, grossDuration - awakeDuration);
  return {
    id: options.id || newNapId(startedAt),
    type: "nap",
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    dayStart: state.dayStart,
    bedtime: state.bedtime,
    lastWake: state.lastWake,
    start: startedAt.toISOString(),
    end: endedAt.toISOString(),
    duration,
    awakeDuration,
    goalDuration,
    goalPercent: napGoalPercent(duration, goalDuration),
    mood,
    synced: false
  };
}

function createNightRecord(startedAt, endedAt, awakenings = [], options = {}) {
  const awakeMinutes = totalAwakeMinutes(awakenings);
  const grossDuration = Math.max(1, Math.round((endedAt - startedAt) / 60000));
  return {
    id: options.id || newNightId(startedAt),
    type: "night",
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    dayStart: minutesToTime(dateToDayMinutes(endedAt)),
    bedtime: minutesToTime(dateToDayMinutes(startedAt)),
    lastWake: minutesToTime(dateToDayMinutes(endedAt)),
    start: startedAt.toISOString(),
    end: endedAt.toISOString(),
    duration: Math.max(1, grossDuration - awakeMinutes),
    awakeDuration: awakeMinutes,
    awakenings,
    mood: "",
    synced: false
  };
}

function createFeedingRecord(fedAt, type, side, note, pumpOtherSide = false) {
  return {
    id: `feed-${fedAt.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    at: fedAt.toISOString(),
    type,
    side: type === "breast" ? side : "",
    pumpOtherSide: type === "breast" && ["left", "right"].includes(side) && Boolean(pumpOtherSide),
    note: note || "",
    dayStart: state.dayStart,
    synced: false
  };
}

function createDiaperRecord(changedAt, type) {
  return {
    id: `diaper-${changedAt.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    at: changedAt.toISOString(),
    type,
    dayStart: state.dayStart,
    synced: false
  };
}

function createTummyTimeRecord(startedAt, duration) {
  return {
    id: `tummy-${startedAt.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    at: startedAt.toISOString(),
    duration: clamp(Math.round(Number(duration) || 0), 1, 120),
    dayStart: state.dayStart,
    synced: false
  };
}

function activeNightAwakeningsUntil(endedAt = new Date()) {
  const limit = endedAt instanceof Date ? endedAt : new Date(endedAt);
  const nightStart = new Date(state.activeNightStart || "");
  const hasLimit = !Number.isNaN(limit.getTime());
  const hasNightStart = !Number.isNaN(nightStart.getTime());
  const awakenings = normalizeAwakenings(state.activeNightAwakenings || [])
    .map((item) => {
      const start = new Date(item.start);
      let end = new Date(item.end);
      if (hasNightStart && start < nightStart) return null;
      if (hasLimit && end > limit) end = limit;
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return null;
      return { start: start.toISOString(), end: end.toISOString() };
    })
    .filter(Boolean);
  const awakeStart = new Date(state.activeNightAwakeStart || "");
  const latestEnd = latestAwakeningEndDate(awakenings);
  if (!Number.isNaN(awakeStart.getTime())
    && (!hasNightStart || awakeStart >= nightStart)
    && (Number.isNaN(latestEnd.getTime()) || awakeStart >= latestEnd)
    && hasLimit
    && limit > awakeStart) {
    awakenings.push({ start: awakeStart.toISOString(), end: limit.toISOString() });
  }
  return normalizeAwakenings(awakenings);
}

function normalizeAwakenings(awakenings = []) {
  const ranges = awakenings
    .map((item) => {
      const start = new Date(item.start);
      const end = new Date(item.end);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return null;
      return { start, end };
    })
    .filter(Boolean)
    .sort((a, b) => a.start - b.start);

  const merged = [];
  ranges.forEach((item) => {
    const last = merged[merged.length - 1];
    if (last && item.start <= last.end) {
      if (item.end > last.end) last.end = item.end;
      return;
    }
    merged.push({ start: item.start, end: item.end });
  });

  return merged.map((item) => ({ start: item.start.toISOString(), end: item.end.toISOString() }));
}

function totalAwakeMinutes(awakenings = []) {
  return normalizeAwakenings(awakenings).reduce((sum, item) => {
    return sum + Math.max(1, Math.round((new Date(item.end) - new Date(item.start)) / 60000));
  }, 0);
}

function latestAwakeningEndDate(awakenings = []) {
  const latest = normalizeAwakenings(awakenings)
    .map((item) => new Date(item.end))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b - a)[0];
  return latest || new Date("");
}

function validNightAwakeStart(awakeStart, awakenings = []) {
  const startedAt = new Date(awakeStart || "");
  if (Number.isNaN(startedAt.getTime())) return null;
  const latestEnd = latestAwakeningEndDate(awakenings);
  if (!Number.isNaN(latestEnd.getTime()) && startedAt < latestEnd) return null;
  return startedAt;
}

function activeNightSleepMinutesUntil(startedAt, endedAt = new Date(), awakenings = []) {
  const start = new Date(startedAt);
  const end = new Date(endedAt);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return 0;

  let slept = 0;
  let segmentStart = start;
  normalizeAwakenings(awakenings).forEach((item) => {
    const awakeStart = new Date(item.start);
    const awakeEnd = new Date(item.end);
    if (awakeEnd <= start || awakeStart >= end) return;
    const boundedAwakeStart = awakeStart < start ? start : awakeStart;
    const boundedAwakeEnd = awakeEnd > end ? end : awakeEnd;
    if (boundedAwakeStart > segmentStart) {
      slept += Math.round((boundedAwakeStart - segmentStart) / 60000);
    }
    if (boundedAwakeEnd > segmentStart) segmentStart = boundedAwakeEnd;
  });
  if (end > segmentStart) slept += Math.round((end - segmentStart) / 60000);
  return Math.max(0, slept);
}

function nightAwakeningsNote(night) {
  const awakenings = normalizeAwakenings(night.awakenings || []);
  const awakeMinutes = Number(night.awakeDuration || totalAwakeMinutes(awakenings));
  if (!awakenings.length && !awakeMinutes) return "";
  const ranges = awakenings
    .map((item) => `${timeLabel(new Date(item.start))}-${timeLabel(new Date(item.end))}`)
    .join(", ");
  return `Acordada na noite: ${formatDuration(awakeMinutes)}${ranges ? ` (${ranges})` : ""}`;
}

function napGoalNote(nap) {
  if ((nap.type || "nap") === "night") return "";
  const goal = Number(nap.goalDuration) || napGoalMinutesForIndex(napIndexForStart(new Date(nap.start)));
  const percent = Number(nap.goalPercent) || napGoalPercent(safeDuration(nap), goal);
  return `Meta da soneca: ${formatDuration(goal)} (${percent}% atingido)`;
}

function addNapRecord(nap, options = {}) {
  const { sync = true } = options;
  state.naps.unshift(nap);
  state.naps.sort((a, b) => new Date(b.end) - new Date(a.end));
  state.naps = state.naps.slice(0, 80);
  applyLastWakeFromLatestNap();
  nap.babyName = state.babyName || "";
  nap.babyAge = currentBabyAgeMonths();
  nap.dayStart = state.dayStart;
  nap.bedtime = state.bedtime;
  nap.lastWake = state.lastWake;
  saveState();
  if (sync) syncNapToSheet(nap);
}

function createMealRecord(at, food, water, mealType = "") {
  return {
    id: `meal-${at.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    babyName: state.babyName || "",
    at: at.toISOString(),
    food,
    water: Boolean(water),
    mealType,
    synced: false
  };
}

function addNightRecord(night) {
  state.nights.unshift(night);
  state.nights.sort((a, b) => new Date(b.end) - new Date(a.end));
  state.nights = state.nights.slice(0, 80);
}

function addFeedingRecord(feeding) {
  const duplicate = state.feedings.find((item) => feedingSignature(item) === feedingSignature(feeding));
  if (duplicate) {
    setHint("Mamada duplicada ignorada: já existe um registro igual neste horário.");
    return false;
  }

  state.feedings.unshift(feeding);
  state.feedings = dedupeFeedings(state.feedings)
    .sort((a, b) => new Date(b.at) - new Date(a.at));
  state.feedings = state.feedings.slice(0, 160);
  hydrateFeedingOptions();
  saveState();
  syncFeedingToSheet(feeding);
  scheduleCurrentNotifications();
  return true;
}

function addMealRecord(meal) {
  state.meals = [meal, ...state.meals]
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
  saveState();
  syncMealToSheet(meal);
}

function addDiaperRecord(diaper) {
  const duplicate = state.diapers.find((item) => diaperSignature(item) === diaperSignature(diaper));
  if (duplicate) {
    setHint("Troca duplicada ignorada: já existe um registro igual neste horário.");
    return;
  }

  state.diapers.unshift(diaper);
  state.diapers = dedupeDiapers(state.diapers)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
  saveState();
  syncDiaperToSheet(diaper);
}

function addTummyTimeRecord(tummyTime) {
  const duplicate = state.tummyTimes.find((item) => tummyTimeSignature(item) === tummyTimeSignature(tummyTime));
  if (duplicate) {
    setHint("Tummy time duplicado ignorado: ja existe um registro igual neste horario.");
    return;
  }

  state.tummyTimes.unshift(tummyTime);
  state.tummyTimes = dedupeTummyTimes(state.tummyTimes)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
  saveState();
  syncTummyTimeToSheet(tummyTime);
  scheduleUpcomingNotifications();
  render();
}

function applyNightAsCycleStartIfLatest(night) {
  const endedAt = new Date(night.end);
  if (Number.isNaN(endedAt.getTime())) return;

  const currentCycle = new Date(state.cycleStartAt || "");
  if (!Number.isNaN(currentCycle.getTime()) && endedAt < currentCycle) return;

  state.cycleStartAt = endedAt.toISOString();
  state.dayStart = minutesToTime(dateToDayMinutes(endedAt));
  state.dayStartOverride = false;
  els.dayStart.value = state.dayStart;
  if (!napsToday().length) {
    state.lastWake = state.dayStart;
    els.lastWake.value = state.lastWake;
  } else {
    applyLastWakeFromLatestNap();
  }
}

function applyLastWakeFromLatestNap() {
  if (!state.naps.length) return false;
  const sortedNaps = state.naps
    .slice()
    .sort((a, b) => new Date(b.end) - new Date(a.end));
  const latestWake = new Date(sortedNaps[0].end);
  if (Number.isNaN(latestWake.getTime())) return false;

  state.lastWake = minutesToTime(dateToDayMinutes(latestWake));
  if (els.lastWake) els.lastWake.value = state.lastWake;
  return true;
}

function removeNapRecord(napKey) {
  const nap = state.naps.find((item) => napIdentity(item) === napKey);
  const night = state.nights.find((item) => napIdentity(item) === napKey);
  const record = nap || night;
  if (!record) return;
  state.naps = state.naps.filter((item) => napIdentity(item) !== napKey);
  state.nights = state.nights.filter((item) => napIdentity(item) !== napKey);

  if (!applyLastWakeFromLatestNap()) {
    state.lastWake = minutesToTime(nowMinutes());
    els.lastWake.value = state.lastWake;
  } else {
    els.lastWake.value = state.lastWake;
  }
  saveState();
  const deleteRequest = record.id ? deleteNapFromSheet(record.id) : Promise.resolve();
  render();
  showUndoAction(night ? "Sono noturno excluído" : "Soneca excluída", async () => {
    await deleteRequest;
    await restoreNapRecord(record, Boolean(night));
  });
}

function removeFeedingRecord(feedingKey) {
  const feeding = state.feedings.find((item) => feedingIdentity(item) === feedingKey);
  if (!feeding) return;
  state.feedings = state.feedings.filter((item) => feedingIdentity(item) !== feedingKey);
  saveState();
  const deleteRequest = feeding.id ? deleteFeedingFromSheet(feeding.id) : Promise.resolve();
  render();
  showUndoAction("Mamada excluída", async () => {
    await deleteRequest;
    await restoreFeedingRecord(feeding);
  });
}

function removeMealRecord(id) {
  const meal = state.meals.find((item) => item.id === id);
  if (!meal) return;
  state.meals = state.meals.filter((item) => item.id !== id);
  saveState();
  const deleteRequest = deleteMealFromSheet(id);
  render();
  showUndoAction("Alimentação excluída", async () => {
    await deleteRequest;
    const restored = { ...meal, synced: false };
    state.meals = [restored, ...state.meals].sort((a, b) => new Date(b.at) - new Date(a.at));
    saveState();
    render();
    await syncMealToSheet(restored);
  });
}

function removeDiaperRecord(diaperKey) {
  const diaper = state.diapers.find((item) => diaperIdentity(item) === diaperKey);
  if (!diaper) return;
  state.diapers = state.diapers.filter((item) => diaperIdentity(item) !== diaperKey);
  saveState();
  const deleteRequest = diaper.id ? deleteDiaperFromSheet(diaper.id) : Promise.resolve();
  render();
  showUndoAction("Troca de fralda excluída", async () => {
    await deleteRequest;
    await restoreDiaperRecord(diaper);
  });
}

function removeTummyTimeRecord(tummyKey) {
  const tummyTime = state.tummyTimes.find((item) => tummyTimeIdentity(item) === tummyKey);
  if (!tummyTime) return;
  state.tummyTimes = state.tummyTimes.filter((item) => tummyTimeIdentity(item) !== tummyKey);
  saveState();
  const deleteRequest = tummyTime.id ? deleteTummyTimeFromSheet(tummyTime.id) : Promise.resolve();
  render();
  showUndoAction("Tummy time excluído", async () => {
    await deleteRequest;
    await restoreTummyTimeRecord(tummyTime);
  });
}

function showUndoAction(title, restore) {
  if (!els.undoToast || typeof restore !== "function") return;
  clearTimeout(undoToastTimer);
  pendingUndoAction = restore;
  els.undoToastTitle.textContent = title;
  els.undoToastText.textContent = "Você pode restaurar este registro por alguns segundos.";
  els.undoLastAction.disabled = false;
  els.undoToast.hidden = false;
  requestAnimationFrame(() => els.undoToast.classList.add("is-visible"));
  undoToastTimer = setTimeout(dismissUndoAction, 9000);
}

function dismissUndoAction() {
  clearTimeout(undoToastTimer);
  undoToastTimer = null;
  pendingUndoAction = null;
  if (!els.undoToast) return;
  els.undoToast.classList.remove("is-visible");
  setTimeout(() => {
    if (!els.undoToast.classList.contains("is-visible")) els.undoToast.hidden = true;
  }, 180);
}

async function undoLastDeletedRecord() {
  if (!pendingUndoAction || !els.undoLastAction) return;
  const restore = pendingUndoAction;
  pendingUndoAction = null;
  clearTimeout(undoToastTimer);
  els.undoLastAction.disabled = true;
  els.undoToastText.textContent = "Restaurando no aparelho e na planilha...";
  try {
    await restore();
    els.undoToastTitle.textContent = "Registro restaurado";
    els.undoToastText.textContent = "A correção foi sincronizada com a planilha.";
    setHint("Registro restaurado no aparelho e reenviado para o Google Sheets.");
  } catch (error) {
    els.undoToastTitle.textContent = "Restaurado no aparelho";
    els.undoToastText.textContent = "A planilha será sincronizada novamente em breve.";
    setHint(`Registro restaurado; sincronização pendente: ${error.message}`);
  }
  undoToastTimer = setTimeout(dismissUndoAction, 2600);
}

async function restoreNapRecord(record, isNight) {
  const restored = { ...record, synced: false };
  if (isNight) {
    state.nights = [restored, ...state.nights.filter((item) => napIdentity(item) !== napIdentity(restored))]
      .sort((a, b) => new Date(b.end) - new Date(a.end))
      .slice(0, 80);
  } else {
    state.naps = [restored, ...state.naps.filter((item) => napIdentity(item) !== napIdentity(restored))]
      .sort((a, b) => new Date(b.end) - new Date(a.end))
      .slice(0, 80);
    applyLastWakeFromLatestNap();
  }
  saveState();
  render();
  const result = await (isNight ? syncNightToSheet(restored) : syncNapToSheet(restored));
  if (!result?.ok) throw result?.error || new Error("A planilha não confirmou a restauração.");
  return result;
}

async function restoreFeedingRecord(record) {
  const restored = { ...record, synced: false };
  state.feedings = dedupeFeedings([restored, ...state.feedings]).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 160);
  saveState();
  render();
  await syncFeedingToSheet(restored);
  if (!state.feedings.find((item) => feedingIdentity(item) === feedingIdentity(restored))?.synced) {
    throw new Error("A planilha não confirmou a restauração da mamada.");
  }
}

async function restoreDiaperRecord(record) {
  const restored = { ...record, synced: false };
  state.diapers = dedupeDiapers([restored, ...state.diapers]).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 240);
  saveState();
  render();
  await syncDiaperToSheet(restored);
  if (!state.diapers.find((item) => diaperIdentity(item) === diaperIdentity(restored))?.synced) {
    throw new Error("A planilha não confirmou a restauração da troca.");
  }
}

async function restoreTummyTimeRecord(record) {
  const restored = { ...record, synced: false };
  state.tummyTimes = dedupeTummyTimes([restored, ...state.tummyTimes]).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 240);
  saveState();
  render();
  await syncTummyTimeToSheet(restored);
  if (!state.tummyTimes.find((item) => tummyTimeIdentity(item) === tummyTimeIdentity(restored))?.synced) {
    throw new Error("A planilha não confirmou a restauração do tummy time.");
  }
}

function clearHistory() {
  state.naps = [];
  state.nights = [];
  state.feedings = [];
  state.meals = [];
  state.diapers = [];
  state.tummyTimes = [];
  state.cycleStartAt = null;
  state.dayStartOverride = false;
  saveState();
  render();
}

async function requestNotificationPermission() {
  updateNotificationHelp("Verificando suporte de avisos neste navegador...");
  const environment = notificationEnvironment();

  if (!environment.secure) {
    updateNotificationState("Precisa HTTPS");
    updateNotificationHelp("No iPhone, avisos de PWA precisam rodar em HTTPS. O IP local serve para testar a tela, mas não libera push real.");
    return;
  }

  if (!("Notification" in window)) {
    updateNotificationState("Sem suporte");
    updateNotificationHelp("Este navegador não oferece Notification API.");
    return;
  }

  if (!("serviceWorker" in navigator)) {
    updateNotificationState("Sem suporte");
    updateNotificationHelp("Este navegador não oferece Service Worker, então não consegue receber avisos de PWA.");
    return;
  }

  await ensureServiceWorkerReady();

  if (!environment.installed && isAppleMobile()) {
    updateNotificationHelp("No iPhone, abra pelo ícone adicionado à Tela de Início. O Safari em aba comum normalmente não libera avisos de web app.");
  }

  const result = await Notification.requestPermission();
  updateNotificationState();

  if (result === "denied") {
    updateNotificationHelp("Os avisos foram bloqueados. No iPhone, ajuste em Ajustes > Notificações, ou remova e adicione a PWA novamente à Tela de Início.");
    return;
  }

  if (result !== "granted") {
    updateNotificationHelp("Permissão ainda não concedida. Toque novamente e aceite o pedido do sistema quando ele aparecer.");
    return;
  }

  const pushReady = "PushManager" in window;
  if (result === "granted") {
    const pushResult = pushReady ? await subscribeToPushIfConfigured() : { ok: false, message: "Este navegador não oferece push remoto; os avisos só funcionam enquanto o app estiver aberto." };
    backgroundPushReady = pushResult.ok;
    updateNotificationState();
    updateNotificationHelp(pushResult.message);
    if (state.activeNapStart) {
      scheduleActiveNapNotifications();
    } else if (state.activeNightStart) {
      scheduleActiveNightNotifications();
    } else {
      scheduleUpcomingNotifications();
    }
  }
}

function render() {
  if (isInitialLoading) {
    renderLoadingState();
    return;
  }
  reconcileInvalidResumedNight();
  const prediction = calculatePrediction();
  renderProfile();
  updateProfileRoutineStats();
  renderPrediction(prediction);
  renderDayPlanner(prediction);
  renderMealSchedule(prediction);
  renderMedications();
  renderLastFeedingDock();
  renderLastMealDock();
  renderPumping();
  renderTimer();
  renderTodaySleepSummary();
  renderInsights(prediction);
  renderHistory();
  renderSleepDiary();
  renderActivities();
  renderReport();
}

function renderLiveTick() {
  if (isInitialLoading) return;
  const today = dateInputValue(new Date());
  if (medicationScheduleDay !== today) {
    medicationScheduleDay = today;
    scheduleCurrentNotifications();
  }
  reconcileInvalidResumedNight();
  const currentAge = currentBabyAgeMonths();
  if (state.babyAge !== currentAge) {
    state.babyAge = currentAge;
    saveState();
    renderProfile();
    renderActivities();
    renderReport();
    scheduleCurrentNotifications();
  }
  const prediction = calculatePrediction();
  renderPrediction(prediction);
  renderDayPlanner(prediction);
  renderMealSchedule(prediction);
  if (els.medicationSheet?.getAttribute("aria-hidden") === "false") renderMedications();
  renderLastFeedingDock();
  renderLastMealDock();
  renderPumping();
  renderTimer();
  renderTodaySleepSummary();
  renderInsights(prediction);
}

function renderTodaySleepSummary() {
  if (!els.todayDaySleep || !els.todayNightSleep || !els.todayTotalSleep) return;
  const today = dateInputValue(new Date());
  const dayMinutes = napsToday().reduce((sum, nap) => sum + safeDuration(nap), 0)
    + (state.activeNapStart ? activeNapElapsedMinutes(new Date(state.activeNapStart)) : 0);
  const completedNightMinutes = reportNightsForDay(today)
    .reduce((sum, night) => sum + nightDuration(night), 0);
  const activeNightMinutes = state.activeNightStart
    ? activeNightSleepMinutesUntil(new Date(state.activeNightStart), new Date(), activeNightAwakeningsUntil(new Date()))
    : 0;
  const nightMinutes = completedNightMinutes + activeNightMinutes;
  els.todayDaySleep.textContent = formatDuration(dayMinutes);
  els.todayNightSleep.textContent = formatDuration(nightMinutes);
  els.todayTotalSleep.textContent = formatDuration(dayMinutes + nightMinutes);
}

function renderLoadingState() {
  if (els.assistantInsight) els.assistantInsight.textContent = "Carregando sonecas, mamadas e timer ativo...";
  if (els.dayCenterLabel) els.dayCenterLabel.textContent = "carregando";
  if (els.dayCenterTime) els.dayCenterTime.textContent = "--";
  if (els.dayCenterHint) els.dayCenterHint.textContent = "Aguarde a sincronizacao terminar.";
  if (els.daySegments) els.daySegments.innerHTML = "";
  if (els.dayMarkers) els.dayMarkers.innerHTML = "";
  if (els.sleepPressure) els.sleepPressure.textContent = "--";
  if (els.napStatus) els.napStatus.textContent = "Carregando rotina";
}

function renderLastFeedingDock() {
  if (!els.lastFeedingDock) return;
  const feeding = latestPastFeeding();
  els.lastFeedingDock.classList.toggle("has-feeding", Boolean(feeding));
  els.lastFeedingDock.classList.toggle("is-bottle", Boolean(feeding && feeding.type !== "breast"));
  els.breastLeft?.classList.remove("is-active", "is-muted");
  els.breastRight?.classList.remove("is-active", "is-muted");

  if (!feeding) {
    if (els.lastFeedingSummary) els.lastFeedingSummary.textContent = "Sem registro hoje";
    els.breastLeft?.classList.add("is-muted");
    els.breastRight?.classList.add("is-muted");
    return;
  }

  const age = formatFeedingAge(feeding);
  const label = feeding.type === "breast"
    ? feedingSideLabel(feeding.side) || "Peito"
    : feedingLabel(feeding);
  if (els.lastFeedingSummary) els.lastFeedingSummary.textContent = `${label} há ${age}`;

  const side = feeding.side || "";
  if (feeding.type !== "breast") {
    els.breastLeft?.classList.add("is-muted");
    els.breastRight?.classList.add("is-muted");
    return;
  }
  if (side === "left") {
    els.breastLeft?.classList.add("is-active");
    els.breastRight?.classList.add("is-muted");
  } else if (side === "right") {
    els.breastLeft?.classList.add("is-muted");
    els.breastRight?.classList.add("is-active");
  } else if (side === "both") {
    els.breastLeft?.classList.add("is-active");
    els.breastRight?.classList.add("is-active");
  } else {
    els.breastLeft?.classList.add("is-muted");
    els.breastRight?.classList.add("is-muted");
  }
}

function renderLastMealDock() {
  if (!els.lastMealDock) return;
  const meal = latestPastMeal();
  els.lastMealDock.classList.toggle("has-meal", Boolean(meal));
  const summary = meal ? `Há ${formatRecordAge(meal.at)}` : "Sem registro";
  els.lastMealSummary.textContent = summary;
  els.lastMealDock.setAttribute("aria-label", `Última alimentação: ${summary}. Abrir registro de alimentação.`);
}

function renderProfile() {
  const name = state.babyName || "Bebê";
  const age = currentBabyAgeMonths();
  const ageLabel = `${age} ${age === 1 ? "mês" : "meses"}`;
  const dayStart = state.dayStart || state.lastWake || "--:--";

  if (els.profileName) els.profileName.textContent = name;
  if (els.profileMeta) els.profileMeta.textContent = ageLabel;
  els.profileCardName.textContent = name;
  els.profileCardMeta.textContent = `${ageLabel} · dia iniciado às ${dayStart}`;
}

function updateProfileRoutineStats() {
  const today = napsToday();
  const wakeWindowsUsed = today.map(wakeWindowUsedForNap).filter((value) => value > 0);
  const averageWindow = wakeWindowsUsed.length
    ? Math.round(wakeWindowsUsed.reduce((sum, value) => sum + value, 0) / wakeWindowsUsed.length)
    : 0;
  if (els.profileAwakeTime) els.profileAwakeTime.textContent = formatDuration(currentCycleAwakeMinutes());
  if (els.profileGeneralMood) els.profileGeneralMood.textContent = profileGeneralMoodLabel(today);
  if (els.profileAverageWindow) els.profileAverageWindow.textContent = averageWindow ? formatDuration(averageWindow) : "-";
  if (els.profileAssistantObservation) els.profileAssistantObservation.textContent = profileAssistantObservation(today);
}

function calculatePrediction() {
  const age = currentBabyAgeMonths();
  const ageProfile = wakeWindowForAge(age);
  const today = napsToday();
  const recent = state.naps.slice(0, 7);
  const lastNap = today[0];
  const sleep24 = sleepInLast24Hours();
  const bedtimeMinutes = safeTimeToMinutes(state.bedtime, 19 * 60 + 30);
  const lastWakeMinutes = effectiveLastWakeMinutes(today);
  const profile = customWakeWindowProfile(ageProfile, today);

  let adjustment = 0;
  const adjustmentReasons = [];
  if (lastNap && lastNap.duration < 35) {
    adjustment -= 20;
    adjustmentReasons.push(`Última soneca curta: janela reduzida em 20min.`);
  }
  if (lastNap && lastNap.duration > 100) {
    adjustment += 15;
    adjustmentReasons.push(`Última soneca longa: janela ampliada em 15min.`);
  }

  const averageWindow = averageRecentWakeWindow(recent);
  if (averageWindow && !profile.custom) {
    const historyAdjustment = clamp(Math.round((averageWindow - profile.target) * 0.35), -25, 25);
    adjustment += historyAdjustment;
    if (historyAdjustment) {
      adjustmentReasons.push(`Histórico recente: ${historyAdjustment > 0 ? "+" : ""}${historyAdjustment}min na janela.`);
    }
  }

  const expectedSleep = expectedDailySleep(age);
  if (sleep24 < expectedSleep.min * 60) {
    adjustment -= 15;
    adjustmentReasons.push("Sono das últimas 24h abaixo da faixa: janela reduzida em 15min.");
  }
  if (sleep24 > expectedSleep.max * 60) {
    adjustment += 10;
    adjustmentReasons.push("Sono das últimas 24h acima da faixa: janela ampliada em 10min.");
  }
  if (latestNightAwakeMinutes() >= 60) {
    adjustment -= 15;
    adjustmentReasons.push("Noite fragmentada: janela reduzida em 15min.");
  }

  const minimumAdjustment = profile.custom ? -20 : -35;
  if (adjustment < minimumAdjustment) {
    adjustment = minimumAdjustment;
    adjustmentReasons.push(`A soma dos ajustes foi limitada a ${-minimumAdjustment}min de antecipação.`);
  }

  const minWindow = clamp(profile.min + adjustment, 35, 430);
  const targetWindow = clamp(profile.target + adjustment, minWindow, 450);
  let maxWindow = clamp(Math.max(
    profile.max + adjustment,
    profile.custom && Number.isFinite(profile.recentUpper) ? profile.recentUpper + 10 : targetWindow
  ), targetWindow, 480);

  const latestBeforeBed = bedtimeMinutes - 120;
  if (lastWakeMinutes + maxWindow > latestBeforeBed && bedtimeMinutes > lastWakeMinutes) {
    maxWindow = Math.max(targetWindow, latestBeforeBed - lastWakeMinutes);
  }

  const start = lastWakeMinutes + minWindow;
  const target = lastWakeMinutes + targetWindow;
  const end = lastWakeMinutes + maxWindow;
  const pressure = targetWindow > 0 ? clamp(Math.round(((nowMinutes() - lastWakeMinutes) / targetWindow) * 100), 0, 130) : 0;

  const prediction = {
    profile,
    minWindow,
    targetWindow,
    maxWindow,
    start,
    target,
    end,
    pressure,
    sleep24,
    expectedSleep,
    lastWakeMinutes,
    adjustment,
    adjustmentReasons
  };
  if (typeof AdaptiveSleep !== "undefined" && AdaptiveSleep) {
    prediction.adaptive = AdaptiveSleep.assess({
      now: new Date(), base: prediction, naps: state.naps, nights: state.nights,
      diary: state.sleepDiary, signals: state.sleepSignals, feedings: state.feedings,
      meals: state.meals, nextIndex: today.length + 1, leadSettings: state.sleepNoticeLead
    });
    if (prediction.adaptive.confidence !== "baixa") {
      prediction.start = prediction.adaptive.windowStart;
      prediction.end = prediction.adaptive.windowEnd;
      prediction.target = clamp(prediction.target, prediction.start, prediction.end);
    }
  }
  return prediction;
}

function pumpingPlanResult() {
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);
  const target = new Date(state.pumpingPlan?.targetAt || "");
  const targetAt = Number.isNaN(target.getTime()) || target <= now ? now : target;
  return PumpingCalculations.calculatePlan(state.pumpingPlan, state.pumpings, state.feedings, now, state.pumpingUses,
    { now: stockInventoryAt(now).availableMl, beforeToday: stockInventoryAt(todayStart).availableMl,
      target: stockInventoryAt(targetAt, now).availableMl, beforeTodayTarget: stockInventoryAt(targetAt, todayStart).availableMl });
}

function stockInventoryAt(at = new Date(), knownAt = at) {
  const knownUntil = new Date(knownAt).getTime();
  const pumpings = state.pumpings.filter((record) => new Date(record.at).getTime() <= knownUntil);
  const uses = state.pumpingUses.filter((record) => new Date(record.at).getTime() <= knownUntil);
  const merges = state.pumpingMerges.filter((record) => new Date(record.at).getTime() <= knownUntil);
  const discards = state.pumpingDiscards.filter((record) => new Date(record.at).getTime() <= knownUntil);
  const inventory = StockPots.calculate(pumpings, merges, uses, at, discards);
  const initialMl = Math.max(0, Number(state.pumpingPlan?.initialStoredMl) || 0);
  return { ...inventory, availableMl: inventory.availableMl + Math.max(0, initialMl - inventory.unallocatedUseMl), undatedMl: Math.max(0, initialMl - inventory.unallocatedUseMl) };
}

function pumpingPlanIsActive(at = new Date()) {
  if (typeof window.PumpingCalculations?.isPlanActive === "function") {
    return PumpingCalculations.isPlanActive(state.pumpingPlan, at);
  }
  const plan = state.pumpingPlan;
  const target = new Date(plan?.targetAt || "");
  const now = new Date(at);
  return Boolean(plan?.active) && !Number.isNaN(target.getTime())
    && !Number.isNaN(now.getTime()) && target > now;
}

function deactivateExpiredPumpingPlan() {
  if (!state.pumpingPlan?.active || pumpingPlanIsActive()) return;
  state.pumpingPlan = { ...state.pumpingPlan, active: false, updatedAt: new Date().toISOString(), synced: false };
  saveState();
  syncPumpingPlanToSheet();
  scheduleCurrentNotifications();
}

function renderPumping() {
  if (!els.pumpingSheet || !window.PumpingCalculations) return;
  deactivateExpiredPumpingPlan();
  const plan = pumpingPlanResult();
  const active = pumpingPlanIsActive();
  const preferredSide = PumpingCalculations.suggestedSide(state.feedings, state.pumpings, state.pumpingPlan);
  const availability = PumpingCalculations.recommendationAvailability(state.feedings, state.pumpings, new Date());
  const side = PumpingCalculations.availableSuggestedSide(preferredSide, availability);
  const sideTargets = PumpingCalculations.dailySideTargets(plan);
  const todayTotals = pumpingTotalsToday();
  const todayTotal = Math.round(todayTotals.left + todayTotals.right);
  const dailyTarget = active ? Math.max(0, Math.round(plan.dailyTargetMl)) : 0;
  const dailyTargetAchieved = active && dailyTarget > 0 && todayTotal >= dailyTarget;
  const target = new Date(state.pumpingPlan?.targetAt || "");
  const expired = stockInventoryAt().expiredMl;
  const formatSessions = (count) => count ? `${count} registro${count === 1 ? "" : "s"}` : "Nenhum registro";

  els.pumpingHomeCard.hidden = !active;
  els.pumpingHomeAlert.hidden = true;
  els.pumpingHomeAlert.textContent = "";
  els.stockAlertButton.classList.toggle("is-expired", Boolean(expired));
  els.stockAlertButton.setAttribute("aria-label", expired ? `Estoque de leite: ${Math.round(expired)} ml vencidos` : "Estoque de leite: nenhum vencido");
  els.stockExpiredAmount.textContent = expired ? `${Math.round(expired)} ml vencidos precisam ser descartados.` : "Nenhum leite vencido.";
  els.stockQuickDiscard.hidden = !expired;
  if (active) {
    els.pumpingHomeSummary.textContent = `${Math.round(plan.usableAtTargetMl)} de ${Math.round(plan.targetMl)} ml válidos na data · faltam ${Math.round(plan.remainingMl)} ml`;
    els.pumpingHomeProgress.style.width = `${plan.progressPercent}%`;
  }
  els.pumpingStoredMl.textContent = String(Math.round(active ? plan.usableAtTargetMl : plan.storedMl));
  els.pumpingTotalTarget.textContent = active ? `de ${Math.round(plan.targetMl)} ml válidos na data` : "ml disponíveis";
  els.pumpingRemainingMl.textContent = active ? `${Math.round(plan.remainingMl)} ml` : "Plano inativo";
  els.pumpingRemainingSuffix.hidden = !active;
  els.pumpingProgressRing.style.setProperty("--progress", active ? plan.progressPercent : 0);
  els.pumpingTargetDate.textContent = Number.isNaN(target.getTime())
    ? "Configure a data de uso"
    : `Para ${target.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}`;
  els.pumpingDailyTarget.textContent = active
    ? plan.remainingMl
      ? dailyTargetAchieved
        ? `Meta de hoje atingida: ${todayTotal} de ${dailyTarget} ml.`
        : `Meta de hoje ainda não atingida: ${todayTotal} de ${dailyTarget} ml · faltam ${Math.max(0, dailyTarget - todayTotal)} ml.`
      : "Meta atingida. O estoque planejado está completo."
    : state.pumpingPlan?.active ? "A data de uso passou. O plano não está mais ativo." : "Ative o plano para calcular a meta diária.";
  els.pumpingDailyTarget.classList.toggle("is-achieved", dailyTargetAchieved || (active && !plan.remainingMl));
  els.pumpingFormula.innerHTML = `<small>Como chegamos na meta</small><div><span><b>${plan.coverageHours}h</b> para cobrir</span><i class="fa-solid fa-arrow-right"></i><span><b>${plan.feedsNeeded}</b> mamadas</span><i class="fa-solid fa-arrow-right"></i><span><b>${plan.mlPerFeeding} ml</b> cada</span><i class="fa-solid fa-equals"></i><span class="total"><b>${plan.targetMl} ml</b> necessários</span></div>`;
  els.pumpingLeftMl.textContent = `${Math.round(plan.totals.left)} ml ordenhados`;
  els.pumpingRightMl.textContent = `${Math.round(plan.totals.right)} ml ordenhados`;
  els.pumpingAvailableMl.textContent = `${Math.round(stockInventoryAt().availableMl)} ml`;
  renderPumpingUseControls();
  els.pumpingLeftSessions.textContent = `Produção principal · ${formatSessions(plan.totals.leftSessions)}`;
  els.pumpingRightSessions.textContent = `Produção mais lenta · ${formatSessions(plan.totals.rightSessions)}`;
  renderPumpingSideTarget(els.pumpingLeftTarget, todayTotals.left, active ? sideTargets.left : 0);
  renderPumpingSideTarget(els.pumpingRightTarget, todayTotals.right, active ? sideTargets.right : 0);
  renderBreastFill(els.pumpingLeftFill, todayTotals.left, active ? sideTargets.left : 0, "esquerdo");
  renderBreastFill(els.pumpingRightFill, todayTotals.right, active ? sideTargets.right : 0, "direito");
  const suggestLeft = active && side === "left";
  const suggestRight = active && side === "right";
  els.pumpingLeftCard.classList.toggle("is-suggested", suggestLeft);
  els.pumpingRightCard.classList.toggle("is-suggested", suggestRight);
  els.pumpingLeftBadge.hidden = !suggestLeft;
  els.pumpingRightBadge.hidden = !suggestRight;
  els.pumpingOpportunityText.textContent = pumpingOpportunityText(side, plan, availability);
  renderStockPots();
  renderPumpingHistory();
}

function pumpingTotalsToday() {
  const today = dateInputValue(new Date());
  const planStartedAt = new Date(state.pumpingPlan?.startedAt || 0).getTime();
  return state.pumpings.reduce((totals, record) => {
    const at = new Date(record.at || "");
    if (Number.isNaN(at.getTime()) || at.getTime() < planStartedAt || dateInputValue(at) !== today) return totals;
    const amount = Math.max(0, Number(record.amountMl) || 0);
    if (record.side === "left") totals.left += amount;
    else if (record.side === "right") totals.right += amount;
    else {
      totals.left += amount / 2;
      totals.right += amount / 2;
    }
    return totals;
  }, { left: 0, right: 0 });
}

function renderBreastFill(element, amount, target, sideLabel) {
  if (!element) return;
  const percent = target > 0 ? Math.min(100, Math.round((amount / target) * 100)) : 0;
  element.style.setProperty("--fill", `${percent}%`);
  element.classList.toggle("is-empty", percent === 0);
  element.classList.toggle("is-complete", target > 0 && amount >= target);
  element.setAttribute("aria-label", target > 0 && amount >= target
    ? `Meta diária do peito ${sideLabel} atingida`
    : `Meta diária do peito ${sideLabel} em andamento`);
}

function renderPumpingSideTarget(element, amount, target) {
  if (!element) return;
  if (!target) {
    element.textContent = "Sem meta ativa";
    element.classList.remove("is-achieved");
    return;
  }
  const achieved = target > 0 && amount >= target;
  element.textContent = achieved
    ? `Hoje: ${Math.round(amount)} de ${Math.round(target)} ml · atingida`
    : `Hoje: ${Math.round(amount)} de ${Math.round(target)} ml · faltam ${Math.max(0, Math.round(target - amount))} ml`;
  element.classList.toggle("is-achieved", achieved);
}

function pumpingOpportunityText(side, plan, availability = PumpingCalculations.recommendationAvailability(state.feedings, state.pumpings, new Date())) {
  if (!pumpingPlanIsActive()) return "Ative um plano com data futura para receber sugestões.";
  if (!plan.remainingMl) return "A meta foi atingida. Não é necessário guardar mais leite para este plano.";
  if (availability.globalPause?.reason === "feeding") {
    const fedSide = availability.globalPause.record?.side === "left" ? "esquerdo" : availability.globalPause.record?.side === "right" ? "direito" : "informado";
    return `Mamada recente no peito ${fedSide}. Aguarde cerca de ${availability.globalPause.waitMinutes} min antes de avaliar uma retirada.`;
  }
  if (availability.globalPause?.reason === "upcoming-feeding") {
    return `Mamada prevista perto de ${timeLabel(availability.forecast.expectedAt)}. Vou preservar os dois peitos neste momento.`;
  }
  if (!side) {
    const waitMinutes = Math.min(availability.left.waitMinutes, availability.right.waitMinutes);
    const reservedSide = availability.left.reservedForFeeding ? "esquerdo" : availability.right.reservedForFeeding ? "direito" : "";
    if (reservedSide && availability.forecast) {
      return `O peito ${reservedSide} está reservado para a mamada prevista perto de ${timeLabel(availability.forecast.expectedAt)}. O outro ainda se recupera; reavalie em cerca de ${waitMinutes} min.`;
    }
    return `Os dois peitos estão em recuperação. O próximo estará disponível em cerca de ${waitMinutes} min; ainda faltam ${Math.round(plan.remainingMl)} ml.`;
  }
  const feeding = latestPastFeeding();
  const sideLabel = side === "right" ? "direito" : "esquerdo";
  const sideTargets = PumpingCalculations.dailySideTargets(plan);
  const suggestedMl = side === "right" ? sideTargets.right : sideTargets.left;
  if (availability.allowsSimultaneousPumping && feeding?.type === "breast") {
    const fedSide = feeding.side === "left" ? "esquerdo" : "direito";
    return `Durante esta mamada no peito ${fedSide}, o ${sideLabel} está disponível para retirada simultânea, com alvo de até ${suggestedMl} ml.`;
  }
  const reservedSide = availability.left.reservedForFeeding ? "esquerdo" : availability.right.reservedForFeeding ? "direito" : "";
  if (reservedSide && availability.forecast) {
    return `O peito ${reservedSide} fica reservado para a mamada prevista perto de ${timeLabel(availability.forecast.expectedAt)}. O ${sideLabel} está disponível, com alvo de até ${suggestedMl} ml.`;
  }
  if (feeding?.type === "breast" && ["left", "right"].includes(feeding.side)) {
    const fedSide = feeding.side === "left" ? "esquerdo" : "direito";
    return `Após a mamada no peito ${fedSide}, priorize o ${sideLabel} no próximo intervalo. Sugestão: até ${suggestedMl} ml, sem forçar além do conforto.`;
  }
  if (feeding && minutesSinceDate(feeding.at) >= plan.intervalMinutes * 1.25) {
    return `Já passou mais que o intervalo habitual sem mamada. Se ${babyDisplayName()} não for mamar agora, considere o peito ${sideLabel}, com alvo de até ${suggestedMl} ml.`;
  }
  return `Próxima oportunidade: peito ${sideLabel}, com alvo de até ${suggestedMl} ml e respeitando o conforto e a próxima mamada.`;
}

function renderPumpingHistory() {
  const records = [
    ...state.pumpings.map((record) => ({ ...record, movement: "in" })),
    ...state.pumpingUses.map((record) => ({ ...record, movement: "out" }))
  ].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 12);
  if (!records.length) {
    els.pumpingHistory.innerHTML = '<p class="sync-empty">Nenhuma movimentação no estoque.</p>';
    return;
  }
  els.pumpingHistory.innerHTML = records.map((record) => {
    const used = record.movement === "out";
    const side = used ? "used" : record.side || "both";
    const label = used ? "Leite utilizado" : `Ordenhado · ${side === "left" ? "esquerdo" : side === "right" ? "direito" : "ambos"}`;
    const date = new Date(record.at);
    const deleteAttribute = used ? "data-delete-pumping-use" : "data-delete-pumping";
    return `<article class="pumping-history-item ${used ? "is-use" : ""}"><span class="pumping-history-side ${side}"><i class="fa-solid fa-${used ? "glass-water" : "droplet"}"></i></span><div><strong>${label}</strong><small>${escapeHtml(date.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }))}</small></div><b>${used ? "−" : "+"}${Math.round(record.amountMl)} ml</b><button class="pumping-delete" type="button" ${deleteAttribute}="${escapeHtml(record.id)}" aria-label="Excluir ${used ? "uso" : "ordenha"} do estoque"><i class="fa-solid fa-trash"></i></button></article>`;
  }).join("");
}

function renderStockPots() {
  if (!els.stockPotsList || !window.StockPots) return;
  if (draggingStockPot) return;
  const inventory = stockInventoryAt();
  const visible = inventory.pots.filter((pot) => pot.remainingMl > 0 && !pot.discarded)
    .sort((a, b) => a.expiresAt - b.expiresAt);
  const available = visible.filter((pot) => !pot.expired);
  const nextExpiry = available[0] ? new Date(available[0].expiresAt) : null;
  els.stockSummaryMl.textContent = `${Math.round(inventory.availableMl)} ml disponíveis`;
  els.stockSummaryDetail.textContent = `${available.length} ${available.length === 1 ? "pote" : "potes"} · ${nextExpiry ? `próximo vencimento ${nextExpiry.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}` : "sem próximo vencimento"}`;
  els.stockExpiredAlert.hidden = !inventory.expiredMl;
  els.stockExpiredAlertText.textContent = inventory.expiredMl ? `${Math.round(inventory.expiredMl)} ml de leite vencido precisam ser descartados.` : "";
  els.discardExpiredStock.hidden = !inventory.expiredMl;
  if (!visible.length && !inventory.undatedMl) {
    els.stockPotsList.innerHTML = '<p class="sync-empty">Nenhum pote com leite no estoque.</p>';
    return;
  }
  const rows = visible.map((pot) => {
    const expiry = new Date(pot.expiresAt);
    const fill = Math.max(8, Math.round(pot.remainingMl / pot.amountMl * 100));
    const status = pot.expired ? "Vencido · descartar" : `Validade ${expiry.toLocaleDateString("pt-BR")} · ${expiry.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
    return `<article class="stock-pot-card ${pot.expired ? "is-expired" : ""}" data-stock-pot="${escapeHtml(pot.id)}">
      <span class="stock-pot-grip" data-stock-pot-grip="${escapeHtml(pot.id)}" aria-label="Segure e arraste pote de ${pot.remainingMl} ml para unificar"><span class="stock-pot-lid"></span><span class="stock-pot-jar" style="--jar-fill:${fill}%"><i class="fa-solid fa-droplet"></i></span></span>
      <span class="stock-pot-info"><span class="stock-pot-top"><strong>${Math.round(pot.remainingMl)} ml</strong>${pot.id === available[0]?.id ? '<b class="stock-pot-first">Usar primeiro</b>' : ""}</span><span>${escapeHtml(status)}</span><em>${pot.sourceIds.length > 1 ? `${pot.sourceIds.length} ordenhas neste pote` : "1 ordenha neste pote"}</em></span>
    </article>`;
  });
  if (inventory.undatedMl) rows.push(`<p class="stock-pots-legacy">${Math.round(inventory.undatedMl)} ml de estoque inicial sem data de extração; não é possível calcular sua validade nem unificá-lo.</p>`);
  els.stockPotsList.innerHTML = rows.join("");
}

function startStockPotDrag(event) {
  const grip = event.target.closest("[data-stock-pot-grip]");
  if (!grip || event.button !== 0) return;
  const card = grip.closest("[data-stock-pot]");
  if (!card || card.classList.contains("is-expired")) return;
  draggingStockPot = { id: card.dataset.stockPot, pointerId: event.pointerId, targetId: null, active: false,
    startX: event.clientX, startY: event.clientY, pointerType: event.pointerType, timer: null };
  grip.setPointerCapture(event.pointerId);
  if (event.pointerType === "touch") {
    draggingStockPot.timer = setTimeout(() => activateStockPotDrag(), 220);
  }
}

function activateStockPotDrag() {
  if (!draggingStockPot || draggingStockPot.active) return;
  draggingStockPot.active = true;
  els.stockPotsList.querySelector(`[data-stock-pot="${CSS.escape(draggingStockPot.id)}"]`)?.classList.add("is-dragging");
  els.stockPotsList.querySelectorAll(".stock-pot-card:not(.is-expired):not(.is-dragging)")
    .forEach((card) => card.classList.add("is-can-receive"));
}

function moveStockPotDrag(event) {
  if (!draggingStockPot || event.pointerId !== draggingStockPot.pointerId) return;
  const distance = Math.hypot(event.clientX - draggingStockPot.startX, event.clientY - draggingStockPot.startY);
  if (!draggingStockPot.active) {
    if (draggingStockPot.pointerType === "touch") {
      if (distance > 10) cancelStockPotDrag();
      return;
    }
    if (distance < 8) return;
    activateStockPotDrag();
  }
  event.preventDefault();
  const hovered = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-stock-pot]");
  const targetId = hovered && els.stockPotsList.contains(hovered) && !hovered.classList.contains("is-expired") && hovered.dataset.stockPot !== draggingStockPot.id ? hovered.dataset.stockPot : null;
  els.stockPotsList.querySelectorAll(".is-drop-target").forEach((card) => card.classList.remove("is-drop-target"));
  if (targetId) hovered.classList.add("is-drop-target");
  draggingStockPot.targetId = targetId;
}

function cancelStockPotDrag() {
  if (draggingStockPot?.timer) clearTimeout(draggingStockPot.timer);
  draggingStockPot = null;
  els.stockPotsList?.querySelectorAll(".is-dragging, .is-drop-target, .is-can-receive")
    .forEach((card) => card.classList.remove("is-dragging", "is-drop-target", "is-can-receive"));
}

function finishStockPotDrag(event) {
  if (!draggingStockPot || event.pointerId !== draggingStockPot.pointerId) return;
  const wasActive = draggingStockPot.active;
  if (wasActive) moveStockPotDrag(event);
  const { id, targetId } = draggingStockPot || {};
  cancelStockPotDrag();
  if (wasActive && targetId) mergeStockPots(id, targetId);
}

async function mergeStockPots(sourceId, targetId) {
  if (stockMergeInFlight) return;
  stockMergeInFlight = true;
  els.stockPotsMessage.textContent = "Conferindo os potes...";
  try {
    if (SHEETS_WEB_APP_URL) await loadPumpingsFromSheet({ deferRender: true });
    const pots = stockInventoryAt().pots;
    const source = pots.find((pot) => pot.id === sourceId || pot.sourceIds.includes(sourceId));
    const target = pots.find((pot) => pot.id === targetId || pot.sourceIds.includes(targetId));
    if (!source || !target || source.id === target.id || source.expired || target.expired || !source.remainingMl || !target.remainingMl) {
      renderPumping();
      els.stockPotsMessage.textContent = "Os potes mudaram. Sincronize e tente arrastar novamente.";
      return;
    }
    const combinedMl = source.remainingMl + target.remainingMl;
    const oldestExpiry = new Date(Math.min(source.expiresAt, target.expiresAt));
    const warning = `Unificar somente estes dois potes? O novo pote terá ${combinedMl} ml e ficará com a validade do mais antigo: ${oldestExpiry.toLocaleString("pt-BR")}.`;
    if (!window.confirm(warning)) {
      els.stockPotsMessage.textContent = "Unificação cancelada; os potes continuam separados.";
      return;
    }
    const record = { id: `pump-merge-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, sourceId: source.id, targetId: target.id, at: new Date().toISOString(), synced: false };
    state.pumpingMerges.unshift(record);
    saveState();
    render();
    await syncPumpingMergeToSheet(record);
    const synced = state.pumpingMerges.find((item) => item.id === record.id)?.synced;
    els.stockPotsMessage.textContent = `${combinedMl} ml unificados. Validade: ${oldestExpiry.toLocaleString("pt-BR")}.${synced ? "" : " Salvo neste aparelho; sincronização pendente."}`;
  } catch (error) {
    els.stockPotsMessage.textContent = `Não consegui unificar agora: ${error.message}`;
  } finally {
    stockMergeInFlight = false;
  }
}

async function discardExpiredStock() {
  if (stockDiscardInFlight) return;
  stockDiscardInFlight = true;
  els.discardExpiredStock.disabled = true;
  els.stockQuickDiscard.disabled = true;
  els.stockQuickMessage.textContent = "";
  try {
    if (SHEETS_WEB_APP_URL) await loadPumpingsFromSheet({ deferRender: true });
    const expiredPots = stockInventoryAt().pots.filter((pot) => pot.expired && !pot.discarded && pot.remainingMl > 0);
    const amountMl = expiredPots.reduce((sum, pot) => sum + pot.remainingMl, 0);
    if (!amountMl) {
      render();
      els.stockPotsMessage.textContent = "Não há leite vencido para descartar.";
      els.stockQuickMessage.textContent = els.stockPotsMessage.textContent;
      return;
    }
    if (!window.confirm(`Descartar todos os ${expiredPots.length} potes vencidos (${amountMl} ml)? Eles sairão da lista, mas as ordenhas continuarão no histórico.`)) return;
    const record = {
      id: `pump-discard-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      at: new Date().toISOString(),
      sourceIds: expiredPots.flatMap((pot) => pot.sourceIds),
      amountMl,
      synced: false
    };
    state.pumpingDiscards.unshift(record);
    saveState();
    render();
    await syncPumpingDiscardToSheet(record);
    const synced = state.pumpingDiscards.find((item) => item.id === record.id)?.synced;
    els.stockPotsMessage.textContent = `${amountMl} ml vencidos descartados.${synced ? "" : " Salvo neste aparelho; sincronização pendente."}`;
    els.stockQuickMessage.textContent = els.stockPotsMessage.textContent;
  } catch (error) {
    els.stockPotsMessage.textContent = `Não consegui descartar agora: ${error.message}`;
    els.stockQuickMessage.textContent = els.stockPotsMessage.textContent;
  } finally {
    stockDiscardInFlight = false;
    els.discardExpiredStock.disabled = false;
    els.stockQuickDiscard.disabled = false;
  }
}

function renderPrediction(prediction) {
  const today = napsToday();
  els.wakeWindowUsed.textContent = `${formatDuration(prediction.minWindow)} - ${formatDuration(prediction.maxWindow)}`;
  els.sleepPressure.textContent = `${Math.min(prediction.pressure, 100)}%`;
  els.sleepPressureRing.style.strokeDashoffset = String(CIRCLE_LENGTH - CIRCLE_LENGTH * Math.min(prediction.pressure, 100) / 100);

  if (state.activeNapStart) {
    if (els.nextWindow) els.nextWindow.textContent = "Soneca em andamento";
    if (els.nextHint) els.nextHint.textContent = "O próximo cálculo será atualizado quando a soneca for encerrada.";
    return;
  }

  if (state.activeNightStart && state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    const awakeMinutes = Number.isNaN(awakeStart.getTime())
      ? 0
      : Math.max(0, Math.floor((Date.now() - awakeStart.getTime()) / 60000));
    const nightStart = new Date(state.activeNightStart);
    const slept = activeNightSleepMinutesUntil(nightStart, new Date(), activeNightAwakeningsUntil(new Date()));
    if (els.nextWindow) els.nextWindow.textContent = "Acordada na madrugada";
    if (els.nextHint) els.nextHint.textContent = `Acordada h\u00e1 ${formatRingDuration(awakeMinutes)} · sono efetivo até agora: ${formatRingDuration(slept)}.`;
    return;
  }

  if (state.activeNightStart && totalAwakeMinutes(state.activeNightAwakenings || []) > 0) {
    if (els.nextWindow) els.nextWindow.textContent = "Sono noturno";
    if (els.nextHint) els.nextHint.textContent = `Acordada na noite: ${formatRingDuration(totalAwakeMinutes(state.activeNightAwakenings || []))}.`;
    return;
  }

  if (state.activeNightStart) {
    if (els.nextWindow) els.nextWindow.textContent = "Sono noturno";
    if (els.nextHint) els.nextHint.textContent = "O novo ciclo do dia começa quando o sono noturno for encerrado.";
    return;
  }

  if (nightRoutineIsActive()) {
    const night = calculateNightSuggestion(prediction);
    if (els.nextWindow) els.nextWindow.textContent = "Rotina noturna em andamento";
    if (els.nextHint) els.nextHint.textContent = `Sem novas sonecas. Tente dormir perto de ${minutesToTime(night.sleepTime)}.`;
    return;
  }

  const night = calculateNightSuggestion(prediction);
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  if (rescueNap) {
    if (els.nextWindow) els.nextWindow.textContent = "Soneca curta";
    if (els.nextHint) els.nextHint.textContent = `Janela provável ${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)} · uma soneca curta de até ${formatDuration(rescueNap.duration)} ainda pode caber antes da noite.`;
    return;
  }
  if (shouldKeepLateNapVisible(prediction, today, night)) {
    const name = state.babyName || "bebê";
    if (els.nextWindow) els.nextWindow.textContent = "Janela estimada passou";
    if (els.nextHint) els.nextHint.textContent = `${name} passou do horário estimado. Observe os sinais de sono; a próxima previsão será recalculada quando ela acordar.`;
    return;
  }

  if (!shouldSuggestNapBeforeNight(prediction, today)) {
    const delay = minutesUntilNightRoutine(night);
    if (els.nextWindow) els.nextWindow.textContent = delay > 0 ? `Rotina noturna em ${formatDuration(delay)}` : "Rotina noturna agora";
    if (els.nextHint) els.nextHint.textContent = `Observe sinais ${minutesToTime(night.observeStart)} · rotina ${minutesToTime(night.start)}–${minutesToTime(night.routineEnd)} · sono ${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}.`;
    return;
  }

  if (shouldSkipNextNapForNight(prediction, night, today)) {
    const delay = minutesUntilNightRoutine(night);
    if (els.nextWindow) els.nextWindow.textContent = delay > 0 ? `Rotina noturna em ${formatDuration(delay)}` : "Rotina noturna agora";
    if (els.nextHint) els.nextHint.textContent = `Observe sinais ${minutesToTime(night.observeStart)} · rotina ${minutesToTime(night.start)}–${minutesToTime(night.routineEnd)} · sono ${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}.`;
    return;
  }

  if (nowMinutes() > prediction.end) {
    const name = state.babyName || "bebê";
    if (els.nextWindow) els.nextWindow.textContent = "Janela aberta";
    if (els.nextHint) els.nextHint.textContent = `${name} já passou do alvo provável. Observe sinais de sono e ajuste o próximo registro ao encerrar.`;
    return;
  }

  if (els.nextWindow) els.nextWindow.textContent = `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
  const target = minutesToTime(prediction.target);
  const name = state.babyName || "bebê";
  if (els.nextHint) els.nextHint.textContent = `Alvo provável para ${name}: perto de ${target}.`;
}

function renderMealSchedule(prediction) {
  if (!els.mealScheduleList || !MealSchedule) return;
  renderMealNutrition();
  const rules = currentMealRules();
  const age = MealMenu.ageGuidance(currentBabyAgeMonths());
  const activeTypes = Object.fromEntries(MealSchedule.mealTypes.map((type) =>
    [type, rules.activeTypes[type] && age.meals.includes(type)]));
  if (!MealSchedule.mealTypes.some((type) => activeTypes[type])) {
    els.mealScheduleList.innerHTML = "";
    els.mealScheduleNote.textContent = age.meals.length ? "Ative uma refeição nas regras do perfil para ver horários sugeridos." : age.note;
    return;
  }
  if (state.activeNightStart || nightRoutineIsActive()) {
    els.mealScheduleList.innerHTML = "";
    els.mealScheduleNote.textContent = "A rotina noturna está em andamento. Os horários voltam no próximo dia.";
    return;
  }

  const night = calculateNightSuggestion(prediction);
  const today = napsToday();
  const now = nowMinutes();
  const sleepIntervals = today.map((nap) => ({
    start: dateToDayMinutes(new Date(nap.start)),
    end: dateToDayMinutes(new Date(nap.end))
  }));
  if (state.activeNapStart) {
    const start = dateToDayMinutes(new Date(state.activeNapStart));
    const goal = Number(state.activeNapGoalDuration) || 60;
    sleepIntervals.push({ start, end: Math.max(now + 15, start + goal) });
  }
  plannedNapMarkers(prediction, today, night)
    .filter((nap) => !plannedNapOverlapsCompleted(nap, today))
    .forEach((nap) => sleepIntervals.push({ start: nap.start, end: Math.max(nap.end, nap.target + 55) }));

  const suggestions = MealSchedule.dayRhythm({
    date: new Date(),
    now,
    dayStart: safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60),
    nightStart: night.start,
    nightFeedingTime: night.routineEnd,
    activeTypes,
    completedMeals: mealsToday(),
    feedings: feedingsToday(),
    sleepIntervals
  });
  els.mealScheduleList.innerHTML = suggestions.map((item) => {
    const detail = item.status === "done" ? "Registrado hoje"
      : item.status === "passed" ? "Horário passou"
        : item.status === "unavailable" ? "Sem encaixe antes da noite"
          : item.movedForSleep ? "Após a soneca"
            : item.kind === "feeding" ? "Referência; mamada em livre demanda"
              : "Cerca de 2h após o anterior";
    const time = item.status === "passed" ? "Sem registro"
      : item.status === "unavailable" ? "Sem encaixe"
      : `${item.status === "suggested" ? "~" : ""}${minutesToTime(item.time)}`;
    const label = item.kind === "feeding" ? "Mamada" : mealTypeLabel(item.type);
    return `<li class="is-${item.status}${item.kind === "feeding" ? " is-feeding" : ""}"><div><strong>${label}</strong><small>${detail}</small></div><span>${time}</span></li>`;
  }).join("");
  els.mealScheduleNote.textContent = age.note + " Horários aproximados, ajustados após as sonecas e pelos sinais de fome. O jantar tenta ficar 45–90 min antes da mamada noturna, sem limitar mamadas em livre demanda.";
}

function renderMealNutrition() {
  if (!els.mealNutritionContent || !MealMenu) return;
  const day = new Date();
  const rules = currentMealRules();
  const plan = currentWeeklyIngredients();
  const labels = { grains: "Cereais/raízes", beans: "Leguminosas", vegetables: "Legumes/verduras",
    proteins: "Carnes/ovos", fruits: "Frutas" };
  const displayNames = Object.values(MealMenu.normalize(plan)).filter(Array.isArray).flat();
  const foodLabel = (key) => displayNames.find((name) => MealMenu.foodKey(name) === key) || key;
  els.mealNutritionContent.innerHTML = ["day", "week"].map((period) => {
    const summary = MealMenu.nutritionSummary(state.meals, day, period, plan, rules);
    const groups = summary.offered.map((group) => labels[group]).filter(Boolean);
    const missing = summary.missing.map((group) => labels[group]).filter(Boolean);
    const nutrients = Object.entries(summary.sources).map(([nutrient, foods]) =>
      `<li><strong>${escapeHtml(nutrient)}</strong><span>${foods.length ? escapeHtml(foods.map(foodLabel).join(", ")) : "Sem fonte registrada"}</span></li>`).join("");
    return `<section class="meal-nutrition-period"><h3>${period === "day" ? "Hoje" : "Nesta semana"}</h3>
      <p><strong>Grupos registrados:</strong> ${groups.length ? escapeHtml(groups.join(", ")) : "Nenhum ainda"}</p>
      <p><strong>Ainda sem registro:</strong> ${missing.length ? escapeHtml(missing.join(", ")) : "Nenhum dos grupos acompanhados"}</p>
      <details><summary>Possíveis fontes de vitaminas e minerais</summary><ul>${nutrients}</ul></details>
      <p><strong>Para complementar:</strong> ${summary.suggestions.length ? escapeHtml(summary.suggestions.join(", ")) : "Varie as próximas ofertas conforme os ingredientes disponíveis."}</p>
    </section>`;
  }).join("");
}

function renderDayPlanner(prediction) {
  renderCycleDaySelector();
  if (selectedCycleDay) {
    renderHistoricalDayPlanner(selectedCycleDay);
    return;
  }
  els.dayNowHand.style.display = "";
  if (state.activeNightStart) {
    renderNightPlanner();
    return;
  }

  const now = nowMinutes();
  const night = calculateNightSuggestion(prediction);
  const today = napsToday();
  const ringNaps = [...today].sort((a, b) => new Date(a.start) - new Date(b.start));
  const feedings = feedingsToday();
  const meals = mealsToday();
  const pumpings = pumpingsToday();
  const tummyTimes = tummyTimesToday();
  currentRingStartMinutes = safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60);
  currentRingEndMinutes = night.start;
  const plannedNaps = plannedNapMarkers(prediction, today, night)
    .filter((nap) => !plannedNapOverlapsCompleted(nap, ringNaps));
  const medications = pendingMedicationRingMarkers(dateInputValue(new Date()), night.start);

  els.daySegments.innerHTML = "";
  const markers = [
    { type: "day-start", at: safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60), label: state.dayStart || state.lastWake || DEFAULT_DAY_START },
    ...ringNaps.map((nap, index) => ({
      type: "nap",
      at: dateToDayMinutes(new Date(nap.start)),
      label: timeLabel(new Date(nap.start)),
      id: napIdentity(nap),
      index: index + 1
    })),
    ...(state.activeNapStart ? [{ type: "nap", at: dateToDayMinutes(new Date(state.activeNapStart)), label: timeLabel(new Date(state.activeNapStart)) }] : []),
    ...feedings.map((feeding) => ({
      type: "feed",
      at: ringMarkerMinute(new Date(feeding.at)),
      id: feedingIdentity(feeding)
    })),
    ...meals.map((meal) => ({
      type: "meal",
      at: ringMarkerMinute(new Date(meal.at)),
      id: meal.id
    })),
    ...pumpings.map((record) => ({
      type: "pumping",
      at: ringMarkerMinute(new Date(record.at)),
      id: pumpingIdentity(record)
    })),
    ...tummyTimes.map((item) => ({
      type: "tummy",
      at: ringMarkerMinute(new Date(item.at)),
      id: tummyTimeIdentity(item)
    })),
    ...plannedNaps.slice(0, 2).map((nap, index) => ({ type: "next", at: nap.target,
      index: today.length + (state.activeNapStart ? 1 : 0) + index + 1, startLabel: minutesToTime(nap.start),
      endLabel: minutesToTime(nap.end) })),
    ...medications,
    { type: "day-end", at: night.start, label: minutesToTime(night.start) }
  ];

  els.dayMarkers.innerHTML = layoutRingMarkers(markers)
    .filter((marker) => Number.isFinite(marker.at))
    .map((marker) => markerSvg(marker))
    .join("");

  const nowPoint = pointOnCircle(now, 92);
  els.dayNowHand.setAttribute("x2", String(nowPoint.x));
  els.dayNowHand.setAttribute("y2", String(nowPoint.y));
  renderRingCenter(prediction, today);
  renderRingDayLabels(night);
  renderNapForecast(plannedNaps, today.length + (state.activeNapStart ? 1 : 0), prediction);
  if (els.bedtimeSuggestion) {
    els.bedtimeSuggestion.textContent = minutesToTime(night.start);
  }
  if (els.bedtimeReason) {
    els.bedtimeReason.textContent = night.reason;
  }
  els.ringCaptions.innerHTML = "";
  if (els.dayLegend) {
    els.dayLegend.innerHTML = "";
  }
}

function renderCycleDaySelector() {
  if (!els.cycleDaySelector) return;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selected = selectedCycleDay || dateInputValue(today);
  els.cycleDaySelector.innerHTML = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(today);
    day.setDate(day.getDate() - 6 + index);
    const key = dateInputValue(day);
    const weekday = day.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
    const label = day.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    return `<button type="button" data-cycle-day="${key}" aria-label="${label}" aria-pressed="${key === selected}"><span>${weekday}</span><strong>${day.getDate()}</strong></button>`;
  }).join("");
}

function renderHistoricalDayPlanner(dayKey) {
  const day = parseDateInputValue(dayKey);
  if (!day) return;
  const nextDay = new Date(day);
  nextDay.setDate(nextDay.getDate() + 1);
  const dayEnd = nextDay.getTime();
  const wakeNight = state.nights
    .filter((night) => { const end = new Date(night.end); return end >= day && end < nextDay; })
    .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
  const bedtimeNight = state.nights
    .filter((night) => { const start = new Date(night.start); return start >= day && start < nextDay; })
    .sort((a, b) => new Date(a.start) - new Date(b.start))[0];
  const startAt = wakeNight ? new Date(wakeNight.end).getTime() : day.getTime();
  const endAt = bedtimeNight ? new Date(bedtimeNight.start).getTime() : dayEnd - 60000;
  const withinCycle = (record, field = "at") => {
    const at = new Date(record[field]).getTime();
    return Number.isFinite(at) && at >= startAt && at <= endAt;
  };
  const naps = state.naps.filter((nap) => withinCycle(nap, "start"))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const feedings = state.feedings.filter((item) => withinCycle(item));
  const meals = (state.meals || []).filter((item) => withinCycle(item));
  const pumpings = (state.pumpings || []).filter((item) => withinCycle(item));
  const tummyTimes = (state.tummyTimes || []).filter((item) => withinCycle(item));
  const doses = (state.medicationDoses || []).filter((item) => withinCycle(item));
  currentRingStartMinutes = wakeNight ? dateToDayMinutes(new Date(wakeNight.end)) : 0;
  currentRingEndMinutes = bedtimeNight ? dateToDayMinutes(new Date(bedtimeNight.start)) : 23 * 60 + 59;
  const markers = [
    ...(wakeNight ? [{ type: "day-start", at: currentRingStartMinutes, label: minutesToTime(currentRingStartMinutes) }] : []),
    ...naps.map((nap, index) => ({ type: "nap", at: dateToDayMinutes(new Date(nap.start)), id: napIdentity(nap), index: index + 1 })),
    ...feedings.map((item) => ({ type: "feed", at: dateToDayMinutes(new Date(item.at)), id: feedingIdentity(item) })),
    ...meals.map((item) => ({ type: "meal", at: dateToDayMinutes(new Date(item.at)), id: item.id })),
    ...pumpings.map((item) => ({ type: "pumping", at: dateToDayMinutes(new Date(item.at)), id: pumpingIdentity(item) })),
    ...tummyTimes.map((item) => ({ type: "tummy", at: dateToDayMinutes(new Date(item.at)), id: tummyTimeIdentity(item) })),
    ...doses.map((item) => ({ type: "medication-recorded", at: dateToDayMinutes(new Date(item.at)), id: item.id, name: item.name || "Medicamento", time: timeLabel(new Date(item.at)) })),
    ...(bedtimeNight ? [{ type: "day-end", at: currentRingEndMinutes, label: minutesToTime(currentRingEndMinutes) }] : [])
  ];
  els.daySegments.innerHTML = naps.map((nap) => arcPath(dateToDayMinutes(new Date(nap.start)), dateToDayMinutes(new Date(nap.end)), "nap")).join("");
  els.dayMarkers.innerHTML = layoutRingMarkers(markers).map(markerSvg).join("");
  els.dayNowHand.style.display = "none";
  els.dayCenterLabel.textContent = day.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });
  els.dayCenterTime.textContent = naps.length ? `${naps.length} ${naps.length === 1 ? "soneca" : "sonecas"}` : "Sem sonecas";
  els.dayCenterHint.textContent = naps.length ? `${formatDuration(naps.reduce((sum, nap) => sum + safeDuration(nap), 0))} de sono diurno`
    : markers.length ? "Outros registros desse dia no ciclo" : "Sem registros no ciclo";
  els.ringDayStart.querySelector("strong").textContent = wakeNight ? minutesToTime(currentRingStartMinutes) : "--:--";
  els.ringDayEnd.querySelector("strong").textContent = bedtimeNight ? minutesToTime(currentRingEndMinutes) : "--:--";
  els.ringDayEnd.removeAttribute("title");
  if (els.napForecastCard) els.napForecastCard.hidden = true;
  if (els.ringCaptions) els.ringCaptions.innerHTML = "";
  if (els.dayLegend) els.dayLegend.innerHTML = "";
}

function renderNightPlanner() {
  if (els.napForecastCard) els.napForecastCard.hidden = true;
  const startedAt = new Date(state.activeNightStart);
  const now = new Date();
  if (Number.isNaN(startedAt.getTime())) return;

  const nightStart = dateToDayMinutes(startedAt);
  currentRingStartMinutes = nightStart;
  currentRingEndMinutes = normalizeDayMinutes(nightStart + 12 * 60);
  const nowMinute = dateToDayMinutes(now);
  const awakenings = activeNightAwakeningsUntil(now);
  const feedings = feedingsInActiveNight();
  const meals = mealsInActiveNight();
  const pumpings = pumpingsInActiveNight();

  els.daySegments.innerHTML = [
    arcPath(nightStart, nowMinute, "night"),
    ...awakenings.map((item) => arcPath(
      dateToDayMinutes(new Date(item.start)),
      dateToDayMinutes(new Date(item.end)),
      "awake"
    ))
  ].join("");

  els.dayMarkers.innerHTML = [
    { type: "day-end", at: nightStart, label: timeLabel(startedAt) },
    ...feedings.map((feeding) => ({
      type: "feed",
      at: nightFeedingMarkerMinute(new Date(feeding.at), nightStart),
      id: feedingIdentity(feeding)
    })),
    ...meals.map((meal) => ({
      type: "meal",
      at: nightFeedingMarkerMinute(new Date(meal.at), nightStart),
      id: meal.id
    })),
    ...pumpings.map((record) => ({
      type: "pumping",
      at: nightFeedingMarkerMinute(new Date(record.at), nightStart),
      id: pumpingIdentity(record)
    }))
  ]
    .filter((marker) => Number.isFinite(marker.at))
    .map((marker) => markerSvg(marker))
    .join("");

  const nowPoint = pointOnCircle(nowMinute, 92);
  els.dayNowHand.setAttribute("x2", String(nowPoint.x));
  els.dayNowHand.setAttribute("y2", String(nowPoint.y));
  renderNightRingCenter(startedAt, now, awakenings, feedings);
  renderNightRingLabels(startedAt, now);
  if (els.bedtimeSuggestion) els.bedtimeSuggestion.textContent = timeLabel(startedAt);
  if (els.bedtimeReason) els.bedtimeReason.textContent = "Concha noturna ativa: mamadas e despertares aparecem nesta linha da noite.";
  if (els.ringCaptions) els.ringCaptions.innerHTML = "";
  if (els.dayLegend) els.dayLegend.innerHTML = "";
}

function renderNapForecast(plannedNaps, completedCount, prediction) {
  if (!els.napForecastCard || !els.napForecastLabel || !els.napForecastTime || !els.napForecastNote) return;
  const next = plannedNaps[0];
  els.napForecastCard.hidden = !next;
  if (!next) return;
  els.napForecastLabel.textContent = `${ordinalFeminine(completedCount + 1)} soneca`;
  els.napForecastTime.textContent = `${minutesToTime(next.start)}–${minutesToTime(next.end)}`;
  const adaptive = prediction?.adaptive;
  const awakeMinutes = Number.isFinite(adaptive?.awakeNow)
    ? adaptive.awakeNow
    : Math.max(0, nowMinutes() - (prediction?.lastWakeMinutes ?? nowMinutes()));
  els.napForecastCard.dataset.sleepStage = state.activeNapStart ? "sleeping" : adaptive?.stage || "before";
  els.napForecastNote.textContent = state.activeNapStart
    ? "Após acordar, recalcula"
    : `Acordada há ${formatDuration(awakeMinutes)}`;
  els.napForecastCard.title = "Toque para abrir a previsão de sono";
  els.napForecastCard.setAttribute("aria-label", `${els.napForecastLabel.textContent}, ${els.napForecastTime.textContent}. ${els.napForecastNote.textContent}. Toque para ver os detalhes da previsão de sono.`);
}

function renderNightRingCenter(startedAt, now, awakenings, feedings = []) {

  if (state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    const slept = activeNightSleepMinutesUntil(startedAt, now, awakenings);
    els.dayCenterLabel.textContent = "acordada h\u00e1";
    els.dayCenterTime.textContent = formatRingDuration(minutesSinceDate(awakeStart));
    els.dayCenterHint.textContent = `sono efetivo ${formatRingDuration(slept)}`;
    return;
  }

  const awake = totalAwakeMinutes(awakenings);
  const slept = activeNightSleepMinutesUntil(startedAt, now, awakenings);
  const assessment = activeNightSleepAssessment(slept);
  els.dayCenterLabel.textContent = "dormindo h\u00e1";
  els.dayCenterTime.textContent = formatRingDuration(slept);
  els.dayCenterHint.textContent = assessment.exceeded
    ? `meta noturna excedida em ${formatDuration(assessment.excess)} · veja o assistente`
    : awake ? `acordada na noite: ${formatRingDuration(awake)}` : `iniciou ${timeLabel(startedAt)}`;
}

function renderNightRingLabels(startedAt, now) {
  if (els.ringDayStart) {
    els.ringDayStart.querySelector("strong").textContent = timeLabel(startedAt);
  }
  if (els.ringDayEnd) {
    els.ringDayEnd.querySelector("strong").textContent = timeLabel(now);
  }
}

function handleDayMarkerClick(event) {
  const dayEndMarker = event.target.closest(".day-marker-group.day-end");
  if (dayEndMarker) {
    if (selectedCycleDay) showHistoricalNightDetailCard(selectedCycleDay);
    else showNightDetailCard();
    return;
  }

  const recordedMedicationMarker = event.target.closest(".day-marker-group.medication-recorded[data-medication-dose-id]");
  if (recordedMedicationMarker) {
    const dose = state.medicationDoses.find((item) => item.id === recordedMedicationMarker.dataset.medicationDoseId);
    if (dose) showRecordedMedicationDetailCard(dose);
    return;
  }

  const medicationMarker = event.target.closest(".day-marker-group.medication[data-medication-id]");
  if (medicationMarker) {
    const plan = state.medicationPlans.find((item) => item.id === medicationMarker.dataset.medicationId);
    if (plan) showMedicationDetailCard(plan, medicationMarker.dataset.medicationTime);
    return;
  }

  const marker = event.target.closest(".day-marker-group.nap[data-nap-id]");
  const feedMarker = event.target.closest(".day-marker-group.feed[data-feeding-id]");
  if (feedMarker) {
    const feeding = state.feedings.find((item) => feedingIdentity(item) === feedMarker.dataset.feedingId);
    if (feeding) {
      showFeedingDetailCard(feeding);
      return;
    }
  }

  const mealMarker = event.target.closest(".day-marker-group.meal[data-meal-id]");
  if (mealMarker) {
    const meal = state.meals.find((item) => item.id === mealMarker.dataset.mealId);
    if (meal) {
      showMealDetailCard(meal);
      return;
    }
  }

  const pumpingMarker = event.target.closest(".day-marker-group.pumping[data-pumping-id]");
  if (pumpingMarker) {
    const record = state.pumpings.find((item) => pumpingIdentity(item) === pumpingMarker.dataset.pumpingId);
    if (record) {
      showPumpingDetailCard(record);
      return;
    }
  }

  const tummyMarker = event.target.closest(".day-marker-group.tummy[data-tummy-id]");
  if (tummyMarker) {
    const tummyTime = state.tummyTimes.find((item) => tummyTimeIdentity(item) === tummyMarker.dataset.tummyId);
    if (tummyTime) {
      showTummyTimeDetailCard(tummyTime);
      return;
    }
  }

  if (!marker) {
    hideNapDetailCard();
    return;
  }

  const nap = state.naps.find((item) => napIdentity(item) === marker.dataset.napId);
  if (!nap) {
    hideNapDetailCard();
    return;
  }

  if (selectedCycleDay) showHistoricalNapDetailCard(nap, Number(marker.dataset.napIndex || 0));
  else showNapDetailCard(nap, Number(marker.dataset.napIndex || 0));
}

async function handleNapDetailCardClick(event) {
  if (event.target.closest("[data-close-nap-detail]")) {
    hideNapDetailCard();
    return;
  }

  const continueButton = event.target.closest("[data-continue-nap], [data-merge-active-nap]");
  if (continueButton) {
    event.preventDefault();
    event.stopPropagation();
    await continueNapFromRecord(continueButton.dataset.continueNap || continueButton.dataset.mergeActiveNap);
    return;
  }

  const saveEditButton = event.target.closest("[data-save-nap-edit]");
  if (saveEditButton) {
    event.preventDefault();
    event.stopPropagation();
    await saveNapDetailEdits(saveEditButton.dataset.saveNapEdit);
  }
}

function showNapDetailCard(nap, index) {
  if (!els.napDetailCard) return;
  const start = new Date(nap.start);
  const end = new Date(nap.end);
  const title = index ? `${ordinalFeminine(index)} soneca` : "Soneca";
  const goal = Number(nap.goalDuration) || napGoalMinutesForIndex(index || napIndexForStart(start));
  const goalPercent = Number(nap.goalPercent) || napGoalPercent(safeDuration(nap), goal);
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>${title}</span>
    <strong data-nap-preview-range>Soneca: ${timeLabel(start)} - ${timeLabel(end)}</strong>
    <small data-nap-preview-goal="${goal}">Meta: ${formatDuration(goal)} · ${goalPercent}% atingido</small>
    <small data-nap-preview-duration>Duração: ${formatDuration(safeDuration(nap))}</small>
    <div class="nap-detail-edit">
      <label>
        <span>Inicio</span>
        <input type="datetime-local" data-nap-edit-start="${napIdentity(nap)}" value="${toLocalDateTimeValue(start)}">
      </label>
      <label>
        <span>Fim</span>
        <input type="datetime-local" data-nap-edit-end="${napIdentity(nap)}" value="${toLocalDateTimeValue(end)}">
      </label>
    </div>
    <small class="nap-detail-error" data-nap-edit-error="${napIdentity(nap)}"></small>
    <button class="nap-detail-action secondary" type="button" data-save-nap-edit="${napIdentity(nap)}">
      <i class="fa-solid fa-check"></i>
      Salvar horarios
    </button>
    <button class="nap-detail-action" type="button" ${state.activeNapStart ? `data-merge-active-nap="${napIdentity(nap)}"` : `data-continue-nap="${napIdentity(nap)}"`}>
      <i class="fa-solid fa-play"></i>
      ${state.activeNapStart ? "Juntar à soneca ativa" : "Continuar timer"}
    </button>
  `;
  els.napDetailCard.hidden = false;
}

function showHistoricalNapDetailCard(nap, index) {
  if (!els.napDetailCard) return;
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>${index ? `${ordinalFeminine(index)} soneca` : "Soneca"}</span>
    <strong>${timeLabel(new Date(nap.start))}–${timeLabel(new Date(nap.end))}</strong>
    <small>Duração: ${formatDuration(safeDuration(nap))}</small>
  `;
  els.napDetailCard.hidden = false;
}

function updateNapDetailPreview(event) {
  if (!event.target.matches("[data-nap-edit-start], [data-nap-edit-end]")) return;
  const startInput = els.napDetailCard.querySelector("[data-nap-edit-start]");
  const endInput = els.napDetailCard.querySelector("[data-nap-edit-end]");
  const range = els.napDetailCard.querySelector("[data-nap-preview-range]");
  const goalLabel = els.napDetailCard.querySelector("[data-nap-preview-goal]");
  const durationLabel = els.napDetailCard.querySelector("[data-nap-preview-duration]");
  const nap = state.naps.find((item) => napIdentity(item) === startInput?.dataset.napEditStart);
  if (!startInput?.value || !endInput?.value || !range || !goalLabel || !durationLabel || !nap) return;

  const start = new Date(startInput.value);
  const end = new Date(endInput.value);
  const goal = Number(goalLabel.dataset.napPreviewGoal);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    range.textContent = "Soneca: confira início e fim";
    goalLabel.textContent = `Meta: ${formatDuration(goal)} · confira os horários`;
    durationLabel.textContent = "Duração: --";
    return;
  }

  const grossDuration = Math.round((end - start) / 60000);
  const duration = Math.max(1, grossDuration - napAwakeMinutesFromRecord(nap));
  range.textContent = `Soneca: ${timeLabel(start)} - ${timeLabel(end)}`;
  goalLabel.textContent = `Meta: ${formatDuration(goal)} · ${napGoalPercent(duration, goal)}% atingido`;
  durationLabel.textContent = `Duração: ${formatDuration(duration)}`;
}

async function saveNapDetailEdits(napKey) {
  await refreshBeforeTimerAction();
  const nap = state.naps.find((item) => napIdentity(item) === napKey);
  if (!nap) {
    hideNapDetailCard();
    return;
  }
  if (state.activeNapStart && String(nap.id || stableNapId(nap)) === String(state.activeNapResumeId)) {
    showNapEditError(napKey, "Esta soneca já está ativa. Corrija os horários depois de encerrá-la.");
    return;
  }

  const startInput = napDetailField("start", napKey);
  const endInput = napDetailField("end", napKey);
  const startedAt = new Date(startInput?.value || "");
  const endedAt = new Date(endInput?.value || "");

  if (!startInput?.value || !endInput?.value || Number.isNaN(startedAt.getTime()) || Number.isNaN(endedAt.getTime())) {
    showNapEditError(napKey, "Informe inicio e fim validos.");
    return;
  }

  if (endedAt <= startedAt) {
    showNapEditError(napKey, "O fim precisa ser depois do inicio.");
    return;
  }

  if ((endedAt - startedAt) / 60000 > 240) {
    showNapEditError(napKey, "Confira os horarios: a soneca ficou maior que 4 horas.");
    return;
  }

  const activeStart = state.activeNapStart || state.activeNightStart;
  if (activeStart && endedAt > new Date(activeStart)) {
    showNapEditError(napKey, "O fim da soneca precisa ser antes do sono ativo.");
    return;
  }

  const updatedNap = createNapRecord(startedAt, endedAt, nap.mood, {
    id: nap.id || stableNapId(nap),
    awakeDuration: napAwakeMinutesFromRecord(nap),
    goalDuration: nap.goalDuration
  });
  updatedNap.babyName = nap.babyName || state.babyName || "";
  updatedNap.babyAge = Number.isFinite(Number(nap.babyAge)) ? Number(nap.babyAge) : currentBabyAgeMonths();
  updatedNap.dayStart = nap.dayStart || state.dayStart;
  updatedNap.bedtime = nap.bedtime || state.bedtime;
  updatedNap.synced = false;
  updatedNap.needsUpsert = true;
  state.naps = state.naps.map((item) => napIdentity(item) === napKey ? updatedNap : item)
    .sort((a, b) => new Date(b.end) - new Date(a.end));
  applyLastWakeFromLatestNap();
  saveState();
  if (typeof scheduleCurrentNotifications === "function") scheduleCurrentNotifications();
  render();
  showNapDetailCard(updatedNap, napIndexForStart(startedAt));
  setHint("Soneca corrigida. Atualizando Google Sheets...");

  await syncNapToSheet(updatedNap);
}

function showNapEditError(napKey, message) {
  const error = napDetailField("error", napKey);
  if (error) error.textContent = message;
}

function napDetailField(kind, napKey) {
  const attribute = kind === "start" ? "napEditStart" : kind === "end" ? "napEditEnd" : "napEditError";
  const selector = kind === "start" ? "[data-nap-edit-start]" : kind === "end" ? "[data-nap-edit-end]" : "[data-nap-edit-error]";
  return [...(els.napDetailCard?.querySelectorAll(selector) || [])]
    .find((item) => item.dataset[attribute] === napKey) || null;
}

async function continueNapFromRecord(napKey) {
  await refreshBeforeTimerAction();
  if (state.activeNightStart) {
    setHint("Não é possível juntar uma soneca ao sono noturno ativo.");
    return;
  }

  const nap = state.naps.find((item) => napIdentity(item) === napKey);
  if (!nap) {
    hideNapDetailCard();
    return;
  }

  const startedAt = new Date(nap.start);
  const endedAt = new Date(nap.end);
  const nextStart = state.activeNapStart ? new Date(state.activeNapStart) : new Date();
  if (Number.isNaN(startedAt.getTime()) || Number.isNaN(endedAt.getTime())
    || Number.isNaN(nextStart.getTime()) || startedAt >= endedAt || endedAt > nextStart) {
    showNapEditError(napKey, "Confira os horários: a soneca anterior precisa terminar antes do timer atual.");
    return;
  }
  if (!SHEETS_WEB_APP_URL) {
    showNapEditError(napKey, "Não foi possível conferir a planilha. Tente novamente com conexão.");
    return;
  }

  const resumedId = newNapId(startedAt);
  const awakeGapMinutes = Math.max(0, Math.round((nextStart - endedAt) / 60000));
  const awakeMinutes = napAwakeMinutesFromRecord(nap) + awakeGapMinutes
    + (state.activeNapStart ? activeNapAwakeMinutes() : 0);
  const goalDuration = Number(state.activeNapGoalDuration) || Number(nap.goalDuration) || activeNapGoalMinutes();
  const previousActiveId = state.activeNapResumeId;
  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: "setActiveSession",
    id: resumedId,
    type: "nap",
    start: toLocalDateTimeValue(startedAt),
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    napAwakeMinutes: awakeMinutes,
    napGoalDuration: goalDuration,
    awakenings: [{ napGoalDuration: goalDuration }]
  };

  showActionLoading("Juntando sonecas", "Confirmando o timer compartilhado antes de remover o registro anterior...");
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok || result.session?.id !== resumedId
      || activeSessionSignature(result.session) !== activeSessionSignature(payload)) {
      throw new Error(result.error || "O timer compartilhado não confirmou a união.");
    }

    activeSessionWriteGeneration += 1;
    pendingLocalActiveSession = null;
    confirmedSharedSession = { ...result.session };
    sharedSessionChecked = true;
    sharedSessionCheckFailed = false;
    if (previousActiveId) rememberClosedActiveSession(previousActiveId);
    state.activeNapStart = startedAt.toISOString();
    state.activeNapResumeId = resumedId;
    state.activeNapAwakeMinutes = awakeMinutes;
    state.activeNapGoalDuration = goalDuration;
    clearNotificationTimers();
    hideNapDetailCard();
    saveState();

    const deleted = await deleteNapFromSheet(nap.id || stableNapId(nap), { silent: true });
    if (deleted?.ok) {
      state.naps = state.naps.filter((item) => napIdentity(item) !== napKey);
      saveState();
      setHint(`Sonecas unidas. ${formatDuration(awakeMinutes)} acordada entre os ciclos; timer mantido ativo.`);
    } else {
      setHint("Timer unido, mas o registro anterior ainda precisa ser removido da planilha. Tente sincronizar novamente.");
    }
    scheduleActiveNapNotifications();
    render();
  } catch (error) {
    showNapEditError(napKey, `Não consegui juntar as sonecas: ${error.message}`);
  } finally {
    hideActionLoading();
  }
}

function napAwakeMinutesFromRecord(nap) {
  const explicit = Number(nap.awakeDuration);
  if (Number.isFinite(explicit) && explicit >= 0) return Math.round(explicit);
  const gross = Math.max(0, Math.round((new Date(nap.end) - new Date(nap.start)) / 60000));
  return Math.max(0, gross - safeDuration(nap));
}

function showNightDetailCard() {
  if (!els.napDetailCard) return;
  const prediction = calculatePrediction();
  const suggested = calculateNightSuggestion(prediction);
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Rotina noturna</span>
    <strong>Começar rotina: ${minutesToTime(suggested.start)}</strong>
    <small>Alvo para dormir: ${minutesToTime(suggested.sleepTime)}</small>
    <small>${suggested.reason}</small>
  `;
  els.napDetailCard.hidden = false;
}

function showHistoricalNightDetailCard(dayKey) {
  if (!els.napDetailCard) return;
  const night = state.nights.find((item) => dateInputValue(new Date(item.start)) === dayKey);
  if (!night) return;
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Sono noturno registrado</span>
    <strong>Início: ${timeLabel(new Date(night.start))}</strong>
    <small>Fim: ${timeLabel(new Date(night.end))} · sono efetivo ${formatDuration(nightDuration(night))}</small>
  `;
  els.napDetailCard.hidden = false;
}

function showMedicationDetailCard(plan, scheduledTime) {
  if (!els.napDetailCard) return;
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Medicamento previsto</span>
    <strong>${escapeHtml(plan.name)} · ${escapeHtml(scheduledTime)}</strong>
    ${plan.amount ? `<small>${escapeHtml(plan.amount)}</small>` : ""}
    <small>${plan.scheduleType === "routine" ? "No início previsto da rotina noturna; o horário pode mudar." : "Horário cadastrado para hoje."}</small>
  `;
  els.napDetailCard.hidden = false;
}

function showRecordedMedicationDetailCard(dose) {
  if (!els.napDetailCard) return;
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Medicamento registrado</span>
    <strong>${escapeHtml(dose.name || "Medicamento")} · ${timeLabel(new Date(dose.at))}</strong>
    ${dose.amount ? `<small>${escapeHtml(dose.amount)}</small>` : ""}
  `;
  els.napDetailCard.hidden = false;
}

function showFeedingDetailCard(feeding) {
  if (!els.napDetailCard) return;
  const fedAt = new Date(feeding.at);
  const side = feedingSideLabel(feeding.side);
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Mamada</span>
    <strong>${timeLabel(fedAt)} · ${feedingLabel(feeding)}</strong>
    <small>Lado: ${side || "não informado"}</small>
    ${feeding.pumpOtherSide ? "<small>Retirada simultânea do outro peito permitida.</small>" : ""}
  `;
  els.napDetailCard.hidden = false;
}

function showMealDetailCard(meal) {
  if (!els.napDetailCard) return;
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>${mealTypeLabel(meal.mealType)}</span>
    <strong>${timeLabel(new Date(meal.at))} · ${escapeHtml(meal.food)}</strong>
    <small>${meal.water ? "Bebeu água" : "Não bebeu água"}</small>
  `;
  els.napDetailCard.hidden = false;
}

function showPumpingDetailCard(record) {
  if (!els.napDetailCard) return;
  const savedAt = new Date(record.at);
  const side = record.side === "left" ? "Peito esquerdo" : record.side === "right" ? "Peito direito" : "Ambos os peitos";
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">×</button>
    <span>Estoque</span>
    <strong>${timeLabel(savedAt)} · ${Math.round(Number(record.amountMl) || 0)} ml</strong>
    <small>${side}</small>
  `;
  els.napDetailCard.hidden = false;
}

function showTummyTimeDetailCard(tummyTime) {
  if (!els.napDetailCard) return;
  const startedAt = new Date(tummyTime.at);
  els.napDetailCard.innerHTML = `
    <button class="nap-detail-close" type="button" data-close-nap-detail aria-label="Fechar">Ã—</button>
    <span>Tummy time</span>
    <strong>${timeLabel(startedAt)} - ${formatDuration(Number(tummyTime.duration) || 0)}</strong>
    <small>Atividade acordada. Nao entra no tempo de sono, mas pode ajudar no gasto de energia.</small>
  `;
  els.napDetailCard.hidden = false;
}

function hideNapDetailCard() {
  if (els.napDetailCard) {
    els.napDetailCard.hidden = true;
  }
}

function renderRingCenter(prediction, today) {
  const nextNapName = `${ordinalFeminine(today.length + 1)} soneca`;
  const now = nowMinutes();
  const target = minutesToTime(prediction.target);
  const name = state.babyName || "bebê";

  if (state.activeNapStart) {
    const startedAt = new Date(state.activeNapStart);
    const elapsed = activeNapElapsedMinutes(startedAt);
    const nightPlan = activeNapNightProtectionPlan(startedAt);
    const goal = nightPlan?.goal || activeNapGoalMinutes();
    const remaining = Math.max(0, goal - elapsed);
    els.dayCenterLabel.textContent = "dormindo há";
    els.dayCenterTime.textContent = formatRingDuration(elapsed);
    els.dayCenterHint.textContent = remaining
      ? `meta ${formatDuration(goal)} · faltam ${formatDuration(remaining)}`
      : `meta ${formatDuration(goal)} atingida`;
    if (nightPlan) {
      els.dayCenterHint.textContent = nightPlanCenterHint(nightPlan, elapsed, remaining);
    }
    return;
  }

  if (state.activeNightStart && state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    const awakeMinutes = Number.isNaN(awakeStart.getTime())
      ? 0
      : Math.max(0, Math.floor((Date.now() - awakeStart.getTime()) / 60000));
    const nightStart = new Date(state.activeNightStart);
    const slept = activeNightSleepMinutesUntil(nightStart, new Date(), activeNightAwakeningsUntil(new Date()));
    els.dayCenterLabel.textContent = "acordada h\u00e1";
    els.dayCenterTime.textContent = formatRingDuration(awakeMinutes);
    els.dayCenterHint.textContent = `sono efetivo ${formatRingDuration(slept)}`;
    return;
  }

  if (state.activeNightStart && totalAwakeMinutes(state.activeNightAwakenings || []) > 0) {
    els.dayCenterLabel.textContent = "sono noturno";
    els.dayCenterTime.textContent = "em andamento";
    els.dayCenterHint.textContent = `acordada na noite: ${formatRingDuration(totalAwakeMinutes(state.activeNightAwakenings || []))}`;
    return;
  }

  if (state.activeNightStart) {
    els.dayCenterLabel.textContent = "sono noturno";
    els.dayCenterTime.textContent = "em andamento";
    els.dayCenterHint.textContent = "O novo ciclo começa ao encerrar a noite.";
    return;
  }

  if (nightRoutineIsActive()) {
    const night = calculateNightSuggestion(prediction);
    els.dayCenterLabel.textContent = "rotina noturna";
    els.dayCenterTime.textContent = "em andamento";
    els.dayCenterHint.textContent = `iniciada ${timeLabel(new Date(state.nightRoutineStartedAt))} · dormir perto de ${minutesToTime(night.sleepTime)}`;
    return;
  }

  const night = calculateNightSuggestion(prediction);
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  if (rescueNap) {
    els.dayCenterLabel.textContent = "soneca curta";
    els.dayCenterTime.textContent = now < prediction.start ? `em ${formatDuration(prediction.start - now)}` : "janela aberta";
    els.dayCenterHint.textContent = `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
    return;
  }
  if (shouldKeepLateNapVisible(prediction, today, night)) {
    els.dayCenterLabel.textContent = nextNapName;
    els.dayCenterTime.textContent = "reavaliando";
    els.dayCenterHint.textContent = `${name} passou do horário estimado · observe sinais`;
    return;
  }

  if (!shouldSuggestNapBeforeNight(prediction, today)) {
    const delay = minutesUntilNightRoutine(night, now);
    els.dayCenterLabel.textContent = "rotina noturna em";
    els.dayCenterTime.textContent = delay > 0 ? formatDuration(delay) : "agora";
    els.dayCenterHint.textContent = `sinais ${minutesToTime(night.observeStart)} · rotina ${minutesToTime(night.start)} · sono ${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}`;
    return;
  }

  if (shouldSkipNextNapForNight(prediction, night, today)) {
    const delay = minutesUntilNightRoutine(night, now);
    els.dayCenterLabel.textContent = "rotina noturna em";
    els.dayCenterTime.textContent = delay > 0 ? formatDuration(delay) : "agora";
    els.dayCenterHint.textContent = `sinais ${minutesToTime(night.observeStart)} · rotina ${minutesToTime(night.start)} · sono ${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}`;
    return;
  }

  if (now < prediction.start) {
    els.dayCenterLabel.textContent = `${nextNapName} em`;
    els.dayCenterTime.textContent = formatDuration(prediction.start - now);
    els.dayCenterHint.textContent = `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
    return;
  }

  if (now <= prediction.end) {
    els.dayCenterLabel.textContent = nextNapName;
    els.dayCenterTime.textContent = "janela aberta";
    els.dayCenterHint.textContent = `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
    return;
  }

  els.dayCenterLabel.textContent = nextNapName;
  els.dayCenterTime.textContent = "janela aberta";
  els.dayCenterHint.textContent = `${name} já passou do alvo provável.`;
}

function latestPastFeeding() {
  const now = Date.now();
  return dedupeFeedings(state.feedings || [])
    .map((feeding) => ({ feeding, time: new Date(feeding.at).getTime() }))
    .filter((item) => Number.isFinite(item.time) && item.time <= now)
    .sort((a, b) => b.time - a.time)[0]?.feeding || null;
}

function latestPastMeal() {
  const now = Date.now();
  return (state.meals || [])
    .map((meal) => ({ meal, time: new Date(meal.at).getTime() }))
    .filter((item) => Number.isFinite(item.time) && item.time <= now)
    .sort((a, b) => b.time - a.time)[0]?.meal || null;
}

function renderRingDayLabels(night) {
  const dayStart = normalizeTimeField(state.dayStart || state.lastWake) || DEFAULT_DAY_START;
  const dayEnd = minutesToTime(night.start);
  if (els.ringDayStart) {
    els.ringDayStart.querySelector("strong").textContent = dayStart;
  }
  if (els.ringDayEnd) {
    els.ringDayEnd.querySelector("strong").textContent = dayEnd;
    els.ringDayEnd.setAttribute("title", `Observe sinais ${minutesToTime(night.observeStart)}. Rotina ${minutesToTime(night.start)}–${minutesToTime(night.routineEnd)}. Sono provável ${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}.`);
  }
}

function plannedNapMarkers(prediction, today, night) {
  if (nightRoutineIsActive()
    || minutesBetweenClock(nowMinutes(), night.start) <= NIGHT_ROUTINE_NAP_CUTOFF_MINUTES) {
    return [];
  }
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  if (rescueNap && !state.activeNapStart) {
    return [{
      start: prediction.start,
      end: prediction.end,
      target: clamp(prediction.target, prediction.start, prediction.end)
    }];
  }
  if (!state.activeNapStart && !shouldSuggestNapBeforeNight(prediction, today)) return [];

  const done = today.length + (state.activeNapStart ? 1 : 0);
  const total = Math.max(plannedNapCount(), done + (shouldSuggestNapBeforeNight(prediction, today) ? 1 : 0));
  const remaining = Math.max(0, total - done);
  if (!remaining || state.activeNightStart) return [];
  if (state.activeNapStart && activeNapNightProtectionPlan(new Date(state.activeNapStart))) return [];
  if (shouldSkipNextNapForNight(prediction, night, today)) return [];

  const markers = [];
  const now = nowMinutes();
  let start = state.activeNapStart ? now + 45 : prediction.start;
  const dayEnd = night.start;
  const latestNapEnd = dayEnd - NIGHT_ROUTINE_TRANSITION_MINUTES;
  const latestNapStart = latestNapEnd - 15;
  const available = Math.max(remaining * 36, minutesBetweenClock(start, dayEnd) - 24);
  const step = remaining <= 1 ? 0 : available / remaining;

  for (let index = 0; index < remaining; index += 1) {
    const windowStart = index === 0 && !state.activeNapStart ? start : start + Math.round(step * index);
    if (windowStart > latestNapStart) continue;
    const windowEnd = Math.min(index === 0 && !state.activeNapStart ? prediction.end : windowStart + 30, latestNapEnd);
    if (windowEnd - windowStart < 15) continue;
    markers.push({ start: windowStart, end: windowEnd,
      target: Math.round((windowStart + windowEnd) / 2) });
  }

  return markers;
}

function plannedNapOverlapsCompleted(plannedNap, completedNaps) {
  return completedNaps.some((nap) => {
    const start = dateToDayMinutes(new Date(nap.start));
    const end = dateToDayMinutes(new Date(nap.end || nap.start));
    return clockDistance(plannedNap.target, start) <= 25
      || clockDistance(plannedNap.start, start) <= 25
      || clockRangesOverlap(plannedNap.start, plannedNap.end, start, end);
  });
}

function layoutRingMarkers(markers) {
  const placed = [];
  const radiusByCollision = [92, 82, 102, 74, 110];

  return markers.map((marker) => {
    if (!Number.isFinite(marker.at) || marker.type === "day-start" || marker.type === "day-end") {
      return marker;
    }

    const nearbyCount = placed.filter((placedMarker) => clockDistance(placedMarker.at, marker.at) <= 10).length;
    placed.push(marker);
    return {
      ...marker,
      trackRadius: marker.type === "medication" && clockDistance(marker.at, currentRingEndMinutes) <= 10
        ? [74, 110, 66, 118][Math.min(nearbyCount, 3)]
        : radiusByCollision[Math.min(nearbyCount, radiusByCollision.length - 1)]
    };
  });
}

function recentWakeAfterSimilarNaps(lastNap, ageProfile) {
  const duration = safeDuration(lastNap);
  const currentStart = new Date(lastNap.start).getTime();
  if (!Number.isFinite(currentStart)) return null;

  const sleepStarts = [
    ...state.naps.map((nap) => new Date(nap.start).getTime()),
    ...state.nights.map((night) => new Date(night.start).getTime())
  ].filter(Number.isFinite).sort((a, b) => a - b);
  const samples = state.naps
    .map((nap) => {
      const end = new Date(nap.end).getTime();
      const difference = Math.abs(safeDuration(nap) - duration);
      if (!Number.isFinite(end) || end >= currentStart || difference > 20) return null;
      const nextStart = sleepStarts.find((start) => start > end);
      const minutes = Math.round((nextStart - end) / 60000);
      if (!Number.isFinite(minutes) || minutes < 35 || minutes > Math.min(360, ageProfile.max + 90)) return null;
      const daysAgo = Math.max(0, (currentStart - end) / 86400000);
      const weight = (1 - difference / 40) / (1 + daysAgo / 7);
      return { minutes, weight, end };
    })
    .filter(Boolean)
    .sort((a, b) => b.end - a.end)
    .slice(0, 10);
  if (!samples.length) return null;
  const totalWeight = samples.reduce((sum, sample) => sum + sample.weight, 0);
  return {
    minutes: Math.round(samples.reduce((sum, sample) => sum + sample.minutes * sample.weight, 0) / totalWeight),
    samples: samples.length
  };
}

function calculateNightSuggestion(prediction) {
  const profile = wakeWindowForAge(currentBabyAgeMonths());
  const today = napsToday();
  const lastNap = today[0];
  const lastWake = effectiveLastWakeMinutes(today);
  const plannedBedtime = safeTimeToMinutes(state.bedtime, 19 * 60 + 30);

  if (nightRoutineIsActive()) {
    const routineStartedAt = new Date(state.nightRoutineStartedAt);
    const routineStart = dateToDayMinutes(routineStartedAt);
    const sleepTime = normalizeDayMinutes(routineStart + EVENING_ROUTINE_MINUTES);
    return {
      start: routineStart,
      sleepTime,
      observeStart: routineStart,
      routineEnd: routineStart,
      sleepStart: sleepTime,
      sleepEnd: sleepTime,
      desiredSleepTime: plannedBedtime,
      reason: `Rotina iniciada às ${minutesToTime(routineStart)}; alvo de dormir após cerca de ${formatDuration(EVENING_ROUTINE_MINUTES)}, perto de ${minutesToTime(sleepTime)}.`
    };
  }

  if (!lastNap) {
    const routineStart = plannedBedtime - EVENING_ROUTINE_MINUTES;
    return {
      start: routineStart,
      observeStart: routineStart - 10,
      routineEnd: routineStart + 15,
      sleepTime: plannedBedtime,
      sleepStart: plannedBedtime - 15,
      sleepEnd: plannedBedtime + 15,
      desiredSleepTime: plannedBedtime,
      reason: `Sem soneca concluída neste ciclo. Observe sinais perto de ${minutesToTime(routineStart - 10)}, inicie a rotina perto de ${minutesToTime(routineStart)} e considere sono entre ${minutesToTime(plannedBedtime - 15)} e ${minutesToTime(plannedBedtime + 15)}.`
    };
  }

  const duration = safeDuration(lastNap);
  const napSleepToday = today.reduce((sum, nap) => sum + safeDuration(nap), 0);
  const previousWake = wakeWindowUsedForNap(lastNap);
  const history = recentWakeAfterSimilarNaps(lastNap, profile);
  let targetWindow = profile.target + 40;
  if (duration < 10) targetWindow -= 100;
  else if (duration < 20) targetWindow -= 85;
  else if (duration <= 40) targetWindow -= 70;
  else if (duration < 60) targetWindow -= 40;
  else if (duration > 100) targetWindow += 10;

  if (history) {
    const historyWeight = Math.min(0.45, 0.2 + history.samples * 0.06);
    targetWindow = Math.round(targetWindow * (1 - historyWeight) + history.minutes * historyWeight);
  }

  const fatigueAdjustment = previousWake > profile.max
    ? Math.min(10, Math.round((previousWake - profile.max) / 10))
    : 0;
  const mood = String(sleepDiaryEntry(napIdentity(lastNap)).wakeMood || lastNap.mood || "").toLowerCase();
  targetWindow -= fatigueAdjustment;
  if (["upset", "crying", "bad", "mau humorado"].includes(mood)) targetWindow -= 10;
  if (["happy", "calm", "good", "bem humorado"].includes(mood)) targetWindow += 5;
  if (napSleepToday < 60 && currentBabyAgeMonths() >= 4) targetWindow -= 5;
  if (latestNightAwakeMinutes() >= 60) targetWindow -= 5;

  const minimumRoutineWake = currentBabyAgeMonths() <= 2 ? 45 : 60;
  targetWindow = clamp(targetWindow, minimumRoutineWake + 30, profile.max + 45);
  let sleepTime = Math.max(plannedBedtime, lastWake + targetWindow);
  const routineDuration = duration <= 40 ? 40 : EVENING_ROUTINE_MINUTES;
  let routineStart = Math.max(lastWake + minimumRoutineWake, sleepTime - routineDuration);
  let currentMinutes = nowMinutes();
  if (currentMinutes + 12 * 60 < lastWake) currentMinutes += 24 * 60;
  if (currentMinutes >= 16 * 60 && routineStart < currentMinutes) {
    routineStart = Math.max(currentMinutes, lastWake + minimumRoutineWake);
    sleepTime = Math.max(sleepTime, routineStart + 30);
  }

  const observeStart = Math.max(lastWake + Math.max(35, minimumRoutineWake - 10), routineStart - 5);
  const routineEnd = Math.min(routineStart + 15, sleepTime - 20);
  const sleepStart = sleepTime - 15;
  const sleepEnd = sleepTime + 15;
  const historyReason = history ? ` O histórico recente de ${history.samples} soneca${history.samples === 1 ? "" : "s"} de duração semelhante também influenciou a janela.` : "";
  const fatigueReason = fatigueAdjustment ? ` A vigília longa anterior antecipou a janela em ${fatigueAdjustment}min, sem apagar o novo despertar.` : "";
  const reason = `Última soneca de ${formatDuration(duration)} encerrada às ${minutesToTime(lastWake)}. Observe sinais perto de ${minutesToTime(observeStart)}; rotina entre ${minutesToTime(routineStart)} e ${minutesToTime(routineEnd)}; sono provável entre ${minutesToTime(sleepStart)} e ${minutesToTime(sleepEnd)}.${fatigueReason}${historyReason}`;

  return { start: routineStart, observeStart, routineEnd, sleepTime, sleepStart, sleepEnd, desiredSleepTime: plannedBedtime, reason };
}

function minutesUntilNightRoutine(night, now = nowMinutes()) {
  const lastWake = effectiveLastWakeMinutes();
  const current = now + (now + 12 * 60 < lastWake ? 24 * 60 : 0);
  return Math.max(0, night.start - current);
}

function shouldSkipNextNapForNight(prediction, night, today = napsToday()) {
  if (!prediction || !night) return false;
  if (nightRoutineIsActive()
    || minutesBetweenClock(nowMinutes(), night.start) <= NIGHT_ROUTINE_NAP_CUTOFF_MINUTES) {
    return true;
  }
  if (lateRescueNapPlan(prediction, night, today)) return false;
  const napWouldEndTooClose = prediction.end >= night.start - 45;
  const napWouldStartTooClose = prediction.start >= night.start - 90;
  return napWouldEndTooClose || napWouldStartTooClose;
}

function lateRescueNapPlan(prediction, night, today = napsToday()) {
  if (!prediction || !night || state.activeNapStart || state.activeNightStart || nightRoutineIsActive()) return null;

  const age = currentBabyAgeMonths();
  if (age > 12) return null;

  const now = nowMinutes();
  if (minutesBetweenClock(now, night.start) <= NIGHT_ROUTINE_NAP_CUTOFF_MINUTES) return null;
  const windowStart = Math.max(now, prediction.start);
  if (windowStart > prediction.end || windowStart < 15 * 60) return null;

  const daySleep = today.reduce((sum, nap) => sum + safeDuration(nap), 0);
  const dayTarget = sleepGoalsForAge(age).day;
  const daySleepDeficit = Math.max(0, dayTarget - daySleep);
  const lastNap = today[0];
  const hasPlannedSlot = hasPlannedNapSlot(today);
  const lastNapWasShort = Boolean(lastNap && safeDuration(lastNap) < 40);

  if (!hasPlannedSlot && daySleepDeficit < 45 && !lastNapWasShort) return null;

  const duration = clamp(Math.min(25, daySleepDeficit || 20), 15, 25);
  const end = windowStart + duration;
  if (minutesBetweenClock(end, night.start) < NIGHT_ROUTINE_TRANSITION_MINUTES) return null;
  const ageWindow = wakeWindowForAge(age);
  const minimumFinalWindow = clamp(ageWindow.min - 20, 75, 210);
  const desiredSleep = safeTimeToMinutes(state.bedtime, 19 * 60 + 30);
  const latestAcceptableSleep = desiredSleep + 45;
  const recommendedSleep = Math.max(desiredSleep, end + minimumFinalWindow);

  if (recommendedSleep > latestAcceptableSleep) return null;

  return {
    start: windowStart,
    end,
    duration,
    recommendedSleep,
    daySleepDeficit
  };
}

function shouldSuggestNapBeforeNight(prediction, today = napsToday()) {
  if (!prediction || state.activeNightStart || nightRoutineIsActive()) return false;
  const night = calculateNightSuggestion(prediction);
  const now = nowMinutes();
  if (minutesBetweenClock(now, night.start) <= NIGHT_ROUTINE_NAP_CUTOFF_MINUTES) return false;
  if (lateRescueNapPlan(prediction, night, today)) return true;
  if (shouldSkipNextNapForNight(prediction, night)) return false;
  const windowStillUseful = prediction.end >= now - 10;
  if (!windowStillUseful) return false;
  if (hasPlannedNapSlot(today)) return true;
  const enoughGapAfterNap = minutesBetweenClock(prediction.end, night.start) >= 45;
  const notTooLate = minutesBetweenClock(now, night.start) >= 80;
  return windowStillUseful && enoughGapAfterNap && notTooLate;
}

function shouldKeepLateNapVisible(prediction, today = napsToday(), night = calculateNightSuggestion(prediction)) {
  if (!prediction || state.activeNightStart || nightRoutineIsActive()) return false;
  if (!window.SonecaSleepCalculations?.lateNapShouldStayPrimary) return false;

  return window.SonecaSleepCalculations.lateNapShouldStayPrimary({
    now: nowMinutes(),
    windowEnd: prediction.end,
    nightStart: night.start,
    remainingNapSlots: Math.max(0, plannedNapCount() - today.length),
    minimumNightDistance: NIGHT_ROUTINE_NAP_CUTOFF_MINUTES + 45
  });
}

function effectiveLastWakeMinutes(today = napsToday()) {
  const latestNapToday = today[0];
  if (latestNapToday) {
    const endedAt = new Date(latestNapToday.end);
    if (!Number.isNaN(endedAt.getTime())) return dateToDayMinutes(endedAt);
  }

  return safeTimeToMinutes(state.dayStart || state.lastWake, nowMinutes());
}

function renderTimer() {
  const active = Boolean(state.activeNapStart);
  const nightActive = Boolean(state.activeNightStart);
  const nightAwake = Boolean(state.activeNightAwakeStart);
  els.timerPanel.classList.toggle("is-idle", !active && !nightActive);
  els.timerPanel.classList.toggle("is-active", active || nightActive);
  els.openStartSheet.disabled = false;
  els.startNap.disabled = active || nightActive;
  els.endNap.disabled = !active;
  els.startNight.disabled = active || nightActive;
  if (els.toggleNightRoutine) {
    els.toggleNightRoutine.disabled = active || nightActive;
  }
  if (els.nightRoutineActionLabel) {
    els.nightRoutineActionLabel.textContent = nightRoutineIsActive() ? "Cancelar rotina noturna" : "Iniciar rotina noturna";
  }
  els.endNight.disabled = !nightActive;
  els.startNightAwake.disabled = !nightActive;
  els.startNightAwake.querySelector("strong").textContent = nightAwake ? "Despertar anterior" : "Acordou na madrugada";
  els.endNightAwake.disabled = !nightActive || !nightAwake;
  els.resumeNight.disabled = active || nightActive || !lastClosedNightForResume();
  updateStartActionContext();

  if (nightActive) {
    const startedAt = new Date(state.activeNightStart);
    els.timer.textContent = "noite";
    els.napStatus.textContent = nightAwake ? "Acordada durante o sono noturno" : "Sono noturno em andamento";
    els.currentStart.textContent = timeLabel(startedAt);
    els.currentEnd.textContent = nightAwake ? "voltou a dormir" : "ao acordar";
    els.currentMood.textContent = "Noite";
    return;
  }

  if (!active) {
    const lastNap = state.naps[0];
    els.timer.textContent = "00:00";
    els.napStatus.textContent = "Nenhuma soneca ativa";
    els.currentStart.textContent = lastNap ? timeLabel(new Date(lastNap.start)) : "-";
    els.currentEnd.textContent = lastNap ? timeLabel(new Date(lastNap.end)) : "-";
    els.currentMood.textContent = lastNap ? moodLabel(lastNap.mood) : "-";
    return;
  }
  const startedAt = new Date(state.activeNapStart);
  const elapsedSeconds = activeNapElapsedSeconds(startedAt);
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  const goal = activeNapGoalMinutes();
  els.timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  els.currentStart.textContent = timeLabel(startedAt);
  els.currentEnd.textContent = `meta ${formatDuration(goal)}`;
  els.currentMood.textContent = "-";
  els.napStatus.textContent = `Dormindo há ${formatDuration(minutes)}`;
  els.napStatus.textContent = `Dormindo h\u00e1 ${formatDuration(minutes)} · ${napGoalPercent(minutes, goal)}% da meta`;
}

function updateStartActionContext() {
  const buttons = [
    els.startNap,
    els.endNap,
    els.openFeeding,
    els.openMeal,
    els.openDiaper,
    els.openTummyTime,
    els.startNight,
    els.toggleNightRoutine,
    els.endNight,
    els.startNightAwake,
    els.endNightAwake,
    els.resumeNight,
    els.openManualNap,
    els.openManualNight
  ].filter(Boolean);
  buttons.forEach((button, index) => {
    button.classList.remove("is-context-primary");
    button.style.order = String(index + 20);
  });

  const priority = state.activeNapStart
    ? [els.endNap, els.openFeeding, els.openMeal, els.openDiaper, els.openTummyTime, els.startNap]
    : state.activeNightStart
      ? [state.activeNightAwakeStart ? els.endNightAwake : els.startNightAwake, ...(state.activeNightAwakeStart ? [els.startNightAwake] : []), els.openFeeding, els.openMeal, els.openDiaper, els.endNight, els.resumeNight]
      : nightRoutineIsActive()
        ? [els.startNight, els.toggleNightRoutine, els.openFeeding, els.openMeal, els.openDiaper, els.startNap, els.openTummyTime, els.openManualNap, els.openManualNight]
        : [els.startNap, els.openFeeding, els.openMeal, els.openDiaper, els.toggleNightRoutine, els.startNight, els.openTummyTime, els.openManualNap, els.openManualNight];

  priority.filter(Boolean).forEach((button, index) => {
    button.style.order = String(index + 1);
    if (index < 4) button.classList.add("is-context-primary");
  });
}

function activeNapElapsedSeconds(startedAt = new Date(state.activeNapStart || "")) {
  if (!(startedAt instanceof Date) || Number.isNaN(startedAt.getTime())) return 0;
  const grossSeconds = Math.max(0, Math.floor((Date.now() - startedAt.getTime()) / 1000));
  return Math.max(0, grossSeconds - activeNapAwakeMinutes() * 60);
}

function activeNapElapsedMinutes(startedAt = new Date(state.activeNapStart || "")) {
  return Math.floor(activeNapElapsedSeconds(startedAt) / 60);
}

function activeNapAwakeMinutes() {
  return normalizeNapAwakeMinutes(state.activeNapAwakeMinutes);
}

function normalizeNapAwakeMinutes(value) {
  return clamp(Math.max(0, Math.round(Number(value) || 0)), 0, 240);
}

function renderInsights(prediction) {
  const daySleep = dayNapSleepMinutes();
  const nightSleep = nightSleepInLast24Hours();
  const goals = sleepGoalsForAge(currentBabyAgeMonths());
  els.napCount.textContent = String(napsToday().length);
  renderAdaptiveSleepSummary(prediction);
  if (els.assistantInsight) {
    renderAssistantInsight(assistantSuggestion(prediction, daySleep, nightSleep, goals), prediction);
    renderAssistantCalculationDetails(prediction, daySleep, nightSleep, goals);
  }
}

function renderAssistantInsight(message, prediction) {
  if (!els.assistantInsight) return;
  const insight = assistantInsightParts(message, prediction);
  let pumpingLine = "";
  if (pumpingPlanIsActive() && window.PumpingCalculations) {
    const availability = PumpingCalculations.recommendationAvailability(state.feedings, state.pumpings, new Date());
    const preferredSide = PumpingCalculations.suggestedSide(state.feedings, state.pumpings, state.pumpingPlan);
    const availableSide = PumpingCalculations.availableSuggestedSide(preferredSide, availability);
    pumpingLine = pumpingOpportunityText(availableSide, pumpingPlanResult(), availability);
  }
  els.assistantInsight.innerHTML = `
    <span class="assistant-line"><b>Agora</b>${escapeHtml(insight.now)}</span>
    <span class="assistant-line"><b>Por quê</b>${escapeHtml(insight.why)}</span>
    ${insight.attention ? `<span class="assistant-line attention"><b>Atenção</b>${escapeHtml(insight.attention)}</span>` : ""}
    ${pumpingLine ? `<span class="assistant-line"><b>Estoque</b>${escapeHtml(pumpingLine)}</span>` : ""}
  `;
}

function renderAdaptiveSleepSummary(prediction) {
  if (els.openSleepSignals) {
    els.openSleepSignals.hidden = Boolean(state.activeNapStart || state.activeNightStart);
  }
  if (!els.adaptiveSleepSummary || !els.adaptiveSleepTrigger) return;
  els.adaptiveSleepSummary.hidden = false;
  els.adaptiveSleepTrigger.hidden = Boolean(els.napForecastCard && !els.napForecastCard.hidden);
  els.adaptiveSleepTrigger.dataset.sleepStage = state.activeNapStart || state.activeNightStart
    ? "sleeping" : prediction?.adaptive?.stage || "before";
  if (state.activeNapStart || state.activeNightStart) {
    const isNap = Boolean(state.activeNapStart);
    els.adaptiveSleepTriggerTitle.textContent = isNap ? "Soneca em andamento" : "Sono noturno em andamento";
    els.adaptiveSleepTriggerHint.textContent = "Toque para ver a previsão";
    els.adaptiveSleepSummary.innerHTML = `<strong>${isNap ? "Soneca em andamento" : "Sono noturno em andamento"}</strong><span>A próxima previsão será calculada após o despertar.</span>`;
    return;
  }
  if (!prediction?.adaptive) {
    els.adaptiveSleepTriggerTitle.textContent = "Previsão de sono";
    els.adaptiveSleepTriggerHint.textContent = "Aguardando dados da rotina";
    els.adaptiveSleepSummary.innerHTML = "<span>A previsão aparecerá quando os dados de sono estiverem disponíveis.</span>";
    return;
  }
  const adaptive = prediction.adaptive;
  const stagePreview = {
    before: `Observar a partir de ${minutesToTime(adaptive.observeStart)}`,
    possible: "🟡 Possível sono: observe os sinais",
    probable: `🟢 Janela provável ${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}`,
    prolonged: "🟠 Vigília acima do habitual"
  };
  els.adaptiveSleepTriggerTitle.textContent = `Acordada há ${formatDuration(adaptive.awakeNow)}`;
  els.adaptiveSleepTriggerHint.textContent = stagePreview[adaptive.stage] || "Toque para ver a previsão";
  const stageLabels = {
    before: "Antes do aviso de observação",
    possible: "Possível sono: observe os sinais",
    probable: "Janela provável de sono",
    prolonged: "Vigília acima do habitual: ofereça descanso se ela quiser"
  };
  const comparison = Number.isFinite(adaptive.medianWake)
    ? `Mediana ${formatDuration(adaptive.medianWake)}`
    : "Histórico ainda limitado";
  const lastNap = adaptive.lastNapMinutes === null ? "Sem soneca hoje" : `Última soneca ${formatDuration(adaptive.lastNapMinutes)}`;
  const night = adaptive.nightMinutes === null ? "Noite sem registro completo" : `Noite ${formatDuration(adaptive.nightMinutes)}`;
  els.adaptiveSleepSummary.innerHTML = `
    <strong>Acordada há ${escapeHtml(formatDuration(adaptive.awakeNow))}</strong>
    <span class="adaptive-sleep-stage" data-sleep-stage="${escapeHtml(adaptive.stage)}"><i class="sleep-stage-dot" aria-hidden="true"></i>${escapeHtml(adaptive.stage === "prolonged" && adaptive.confidence === "baixa" ? "Vigília além da janela de referência: observe os sinais" : stageLabels[adaptive.stage])}</span>
    ${adaptive.recentSignal ? "<span>💜 Sinais registrados: reduza estímulos e ofereça colo, se ela quiser.</span>" : ""}
    <span>Observar ${escapeHtml(minutesToTime(adaptive.observeStart))} · Janela ${escapeHtml(minutesToTime(prediction.start))}–${escapeHtml(minutesToTime(prediction.end))}</span>
    <small>${escapeHtml(lastNap)} · ${escapeHtml(night)} · 24h ${escapeHtml(formatDuration(adaptive.sleep24))} · 48h ${escapeHtml(formatDuration(adaptive.sleep48))}</small>
    <small>Confiança ${escapeHtml(adaptive.confidence)} · ${escapeHtml(comparison)}${adaptive.incompleteRecent ? " · Confira registros recentes" : ""}</small>
  `;
}

function saveSleepSignals() {
  const signals = [...document.querySelectorAll("#sleepSignalsOptions input:checked")].map((input) => input.value);
  const other = els.sleepSignalOther?.value?.trim() || "";
  if (!signals.length && !other) {
    setHint("Selecione pelo menos um sinal ou descreva outro.");
    return;
  }
  const response = els.sleepSignalResponse?.value || "";
  const record = { id: `signal-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, at: new Date().toISOString(),
    babyName: babyDisplayName(), signals, other, response, synced: false };
  state.sleepSignals.unshift(record);
  state.sleepSignals = state.sleepSignals.slice(0, 500);
  saveState();
  setSheetOpen(els.sleepSignalsSheet, false);
  document.querySelectorAll("#sleepSignalsOptions input:checked").forEach((input) => { input.checked = false; });
  if (els.sleepSignalOther) els.sleepSignalOther.value = "";
  if (els.sleepSignalResponse) els.sleepSignalResponse.value = "";
  render();
  scheduleCurrentNotifications();
  syncPendingSleepSignalsToSheet();
}

function assistantInsightParts(message, prediction) {
  const text = String(message || "").trim();
  if (state.activeNapStart) {
    return {
      now: text,
      why: "A próxima previsão será recalculada quando a soneca terminar.",
      attention: activeNapNightProtectionPlan(new Date(state.activeNapStart)) ? "Como parece ser a última soneca, o alvo da noite pode mudar se ela esticar." : ""
    };
  }
  if (state.activeNightStart) {
    const startedAt = new Date(state.activeNightStart);
    const current = new Date();
    const slept = Number.isNaN(startedAt.getTime())
      ? 0
      : activeNightSleepMinutesUntil(startedAt, current, activeNightAwakeningsUntil(current));
    const assessment = activeNightSleepAssessment(slept);
    return {
      now: text,
      why: "Durante o sono noturno, o app pausa cálculo de sonecas.",
      attention: state.activeNightAwakeStart
        ? "Registre mamada e toque em Voltou a dormir quando ela pegar no sono."
        : assessment.exceeded
          ? "A duração sozinha não obriga acordar: considere ganho de peso, mamadas e a orientação do pediatra."
          : ""
    };
  }
  const night = prediction ? calculateNightSuggestion(prediction) : null;
  const isNightFocused = /rotina|noite|dormir|soneca esticou/i.test(text);
  return {
    now: text || "Acompanhe a próxima janela calculada.",
    why: isNightFocused && night
      ? night.reason
      : "A leitura usa o último despertar, duração das sonecas e padrão recente.",
    attention: /perto da rotina|muito perto|sem forçar|alerta/i.test(text)
      ? "Evite forçar sono se ela ainda estiver ativa; mantenha estímulo baixo."
      : ""
  };
}

function toggleAssistantCalculationDetails() {
  if (!els.assistantDetails || !els.toggleAssistantDetails) return;
  const open = els.assistantDetails.hidden;
  els.assistantDetails.hidden = !open;
  els.toggleAssistantDetails.setAttribute("aria-expanded", String(open));
  els.toggleAssistantDetails.classList.toggle("is-open", open);
}

function renderAssistantCalculationDetails(prediction, daySleep, nightSleep, goals) {
  if (!els.assistantDetails || !els.toggleAssistantDetails) return;
  const details = assistantCalculationDetails(prediction, daySleep, nightSleep, goals);
  els.assistantDetails.innerHTML = `
    <div class="assistant-calculation-grid">
      ${details.items.map((item) => `<div><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong></div>`).join("")}
    </div>
    <div class="assistant-adjustments">
      <span>O que alterou a previsão</span>
      ${details.reasons.map((reason) => `<p><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>${escapeHtml(reason)}</p>`).join("")}
    </div>
  `;
}

function assistantCalculationDetails(prediction, daySleep, nightSleep, goals) {
  if (state.activeNapStart) {
    const startedAt = new Date(state.activeNapStart);
    const elapsed = Number.isNaN(startedAt.getTime()) ? 0 : Math.max(0, Math.floor((Date.now() - startedAt.getTime()) / 60000));
    return {
      items: [
        { label: "Início", value: Number.isNaN(startedAt.getTime()) ? "Não informado" : timeLabel(startedAt) },
        { label: "Dormindo há", value: formatRingDuration(elapsed) },
        { label: "Meta atual", value: formatDuration(activeNapGoalMinutes()) },
        { label: "Próximo cálculo", value: "Ao encerrar a soneca" }
      ],
      reasons: ["Durante uma soneca ativa, a próxima janela fica pausada para não usar um despertar ainda desconhecido."]
    };
  }

  if (state.activeNightStart) {
    const startedAt = new Date(state.activeNightStart);
    const current = new Date();
    const slept = Number.isNaN(startedAt.getTime()) ? 0 : activeNightSleepMinutesUntil(startedAt, current, activeNightAwakeningsUntil(current));
    return {
      items: [
        { label: "Início da noite", value: Number.isNaN(startedAt.getTime()) ? "Não informado" : timeLabel(startedAt) },
        { label: "Sono líquido", value: formatDuration(slept) },
        { label: "Meta noturna", value: formatDuration(goals.night) },
        { label: "Despertares", value: formatDuration(totalAwakeMinutes(state.activeNightAwakenings || [])) }
      ],
      reasons: ["Durante o sono noturno, as previsões de soneca ficam pausadas até o despertar da manhã."]
    };
  }

  if (nightRoutineIsActive()) {
    const startedAt = new Date(state.nightRoutineStartedAt);
    const night = calculateNightSuggestion(prediction);
    return {
      items: [
        { label: "Rotina iniciada", value: Number.isNaN(startedAt.getTime()) ? "Não informado" : timeLabel(startedAt) },
        { label: "Alvo de dormir", value: minutesToTime(night.sleepTime) },
        { label: "Duração da rotina", value: formatDuration(EVENING_ROUTINE_MINUTES) },
        { label: "Sonecas agora", value: "Pausadas" }
      ],
      reasons: ["O horário de dormir foi recalculado a partir do início real da rotina noturna."]
    };
  }

  const today = napsToday();
  const lastWake = Number.isFinite(prediction?.lastWakeMinutes) ? prediction.lastWakeMinutes : effectiveLastWakeMinutes(today);
  const awakeNow = Math.max(0, nowMinutes() - lastWake);
  const profile = prediction?.profile || wakeWindowForAge(currentBabyAgeMonths());
  const baseLabel = profile.custom
    ? `Histórico (${profile.samples} registros)`
    : `Faixa para ${currentBabyAgeMonths()} meses`;
  let reasons = prediction?.adjustmentReasons?.length
    ? prediction.adjustmentReasons
    : [profile.custom ? "O histórico recente já foi suficiente para personalizar a janela." : "Nenhum ajuste extra aplicado à faixa esperada para a idade."];
  const night = calculateNightSuggestion(prediction);
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  let decisionItems = [
    { label: "Janela calculada", value: `${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}` }
  ];

  if (rescueNap) {
    decisionItems = [
      { label: "Soneca sugerida", value: `${minutesToTime(rescueNap.start)}–${minutesToTime(rescueNap.end)}` },
      { label: "Sono noturno", value: `Perto de ${minutesToTime(rescueNap.recommendedSleep)}` }
    ];
    reasons = [
      `A janela-base (${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}) ficou próxima da noite.`,
      `A soneca foi limitada a ${formatDuration(rescueNap.duration)} para preservar a pressão de sono noturna.`,
      ...reasons
    ];
  } else if (shouldKeepLateNapVisible(prediction, today, night)) {
    decisionItems = [
      { label: "Próxima ação", value: "Observar sinais de sono" },
      { label: "Janela calculada", value: `${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}` }
    ];
    reasons = ["A janela calculada passou, mas ainda há uma soneca prevista e a rotina noturna está distante.", ...reasons];
  } else if (!shouldSuggestNapBeforeNight(prediction, today)) {
    decisionItems = [
      { label: "Observar sinais", value: minutesToTime(night.observeStart) },
      { label: "Iniciar rotina", value: `${minutesToTime(night.start)}–${minutesToTime(night.routineEnd)}` },
      { label: "Sono provável", value: `${minutesToTime(night.sleepStart)}–${minutesToTime(night.sleepEnd)}` }
    ];
    reasons = ["Não há transição segura para outra soneca antes do sono noturno.", ...reasons];
  }

  return {
    items: [
      { label: "Último despertar", value: minutesToTime(lastWake) },
      { label: "Vigília agora", value: formatDuration(awakeNow) },
      ...decisionItems,
      { label: "Base usada", value: baseLabel },
      { label: "Sono diurno", value: `${formatDuration(daySleep)} de ${formatDuration(goals.day)}` },
      { label: "Noite anterior", value: `${formatDuration(nightSleep)} de ${formatDuration(goals.night)}` }
    ],
    reasons
  };
}

function renderHistory() {
  if (!els.historyDate.value) {
    els.historyDate.value = dateInputValue(new Date());
  }

  const records = [
    ...state.naps.map((record) => ({ ...record, type: "nap" })),
    ...state.nights.map((record) => ({ ...record, type: "night" })),
    ...dedupeFeedings(state.feedings).map((record) => ({ ...record, type: "feeding", start: record.at, end: record.at })),
    ...state.meals.map((record) => ({ ...record, type: "meal", start: record.at, end: record.at })),
    ...dedupeDiapers(state.diapers).map((record) => ({ ...record, type: "diaper", diaperType: record.type, start: record.at, end: record.at })),
    ...dedupeTummyTimes(state.tummyTimes).map((record) => ({ ...record, type: "tummy", start: record.at, end: record.at }))
  ]
    .filter((record) => recordDateInputValue(record) === els.historyDate.value)
    .sort((a, b) => new Date(b.end) - new Date(a.end));

  if (!records.length) {
    els.history.innerHTML = `${historyCycleHeader(els.historyDate.value)}<li><span>Nenhum registro nesta data</span><strong>-</strong></li>`;
    return;
  }
  const napNumbers = historyNapNumbers(records);
  els.history.innerHTML = historyCycleHeader(els.historyDate.value) + records.map((record) => {
    const start = new Date(record.start);
    const end = new Date(record.end);
    if (record.type === "feeding") {
      return `<li><div><span>Mamada · ${dateLabel(start)}</span><div class="history-times"><b>${timeLabel(start)}</b><b>${feedingLabel(record)}</b></div></div><div class="history-actions"><div class="history-mood">${feedingSideLabel(record.side)}</div><button class="delete-nap" data-delete-feeding="${feedingIdentity(record)}" aria-label="Excluir mamada" title="Excluir mamada">×</button></div></li>`;
    }
    if (record.type === "meal") {
      return `<li><div><span>${mealTypeLabel(record.mealType)} · ${dateLabel(start)}</span><div class="history-times"><b>${timeLabel(start)}</b><b>${escapeHtml(record.food)}</b></div></div><div class="history-actions"><div class="history-mood">${record.water ? "Bebeu água" : "Sem água"}</div><button class="delete-nap" data-delete-meal="${record.id}" aria-label="Excluir alimentação" title="Excluir alimentação">×</button></div></li>`;
    }
    if (record.type === "diaper") {
      return `<li><div><span>Troca de fralda · ${dateLabel(start)}</span><div class="history-times"><b>${timeLabel(start)}</b><b>${diaperTypeLabel(record.diaperType || record.kind || record.typeValue || record.type)}</b></div></div><div class="history-actions"><div class="history-mood">${diaperHasPoop(record) ? "Com cocô" : "Sem cocô"}</div><button class="delete-nap" data-delete-diaper="${diaperIdentity(record)}" aria-label="Excluir troca" title="Excluir troca">×</button></div></li>`;
    }
    if (record.type === "tummy") {
      return `<li><div><span>Tummy time · ${dateLabel(start)}</span><div class="history-times"><b>${timeLabel(start)}</b><b>${formatDuration(record.duration || 0)}</b></div></div><div class="history-actions"><div class="history-mood">Atividade</div><button class="delete-nap" data-delete-tummy="${tummyTimeIdentity(record)}" aria-label="Excluir tummy time" title="Excluir tummy time">×</button></div></li>`;
    }
    const label = record.type === "night" ? "Sono noturno" : moodLabel(record.mood);
    const typeLabel = record.type === "night" ? "Noite" : `${napNumbers.get(napIdentity(record)) || ""}ª soneca`;
    return `<li><div><span>${typeLabel} · ${dateLabel(start)}</span><div class="history-times"><b>${timeLabel(start)} - ${timeLabel(end)}</b><b>${formatDuration(safeDuration(record))}</b></div></div><div class="history-actions"><div class="history-mood">${label}</div><button class="delete-nap" data-delete-nap="${napIdentity(record)}" aria-label="Excluir registro" title="Excluir registro">×</button></div></li>`;
  }).join("");
}

function historyCycleHeader(dateValue) {
  const date = dateValue ? dateAtTime(dateValue, state.dayStart || DEFAULT_DAY_START) : new Date();
  const dayStart = state.dayStart || DEFAULT_DAY_START;
  const night = state.nights
    .filter((item) => recordDateInputValue(item) === dateValue)
    .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
  const activeNightStart = new Date(state.activeNightStart || "");
  const activeNightOnDate = !Number.isNaN(activeNightStart.getTime()) && dateInputValue(activeNightStart) === dateValue;
  const isToday = dateValue === dateInputValue(new Date());
  const nightLabel = night
    ? `noite encerrada às ${timeLabel(new Date(night.end))}`
    : activeNightOnDate
      ? `noite em andamento desde ${timeLabel(activeNightStart)}`
      : isToday
        ? "noite ainda não iniciada"
        : "noite não registrada";
  return `<li class="history-cycle-header"><div><span>Ciclo do dia</span><div class="history-times"><b>Início ${dayStart}</b><b>${dateLabel(date)} · ${nightLabel}</b></div></div></li>`;
}

function historyNapNumbers(records) {
  const numbers = new Map();
  records
    .filter((record) => record.type === "nap")
    .slice()
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .forEach((nap, index) => numbers.set(napIdentity(nap), index + 1));
  return numbers;
}

function renderSleepDiary() {
  if (!els.sleepDiaryList) return;
  if (els.diarySheet?.getAttribute("aria-hidden") === "true") return;

  const naps = napsToday()
    .slice()
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  if (!naps.length) {
    els.diaryStats.innerHTML = "";
    els.sleepDiaryList.innerHTML = `<div class="empty-diary">Nenhuma soneca finalizada neste ciclo ainda.</div>`;
    els.diaryTips.innerHTML = `<strong>Dica</strong><p>Quando uma soneca for encerrada, ela aparece aqui para você registrar como foi o adormecer.</p>`;
    return;
  }

  els.sleepDiaryList.innerHTML = naps.map((nap, index) => sleepDiaryCard(nap, index + 1)).join("");
  renderSleepDiaryStats(naps);
}

function sleepDiaryCard(nap, napNumber) {
  const id = napIdentity(nap);
  const entry = sleepDiaryEntry(id);
  const start = new Date(nap.start);
  const end = new Date(nap.end);
  const wakeWindowUsed = wakeWindowUsedForNap(nap);
  const completed = sleepDiaryEntryCompleted(entry);
  return `
    <article class="sleep-diary-card${completed ? " is-complete" : ""}">
      <div class="sleep-diary-head">
        <div>
          <span>${napNumber}ª soneca</span>
          <strong>${timeLabel(start)} - ${timeLabel(end)}</strong>
        </div>
        <span class="diary-status">${completed ? "Anotada" : "Pendente"}</span>
        <div class="diary-duration">
          <span>Duração</span>
          <strong>${formatDuration(safeDuration(nap))}</strong>
        </div>
      </div>
      <div class="diary-fields">
        ${diaryChoiceGroup(id, "sleepEndPlace", "Onde terminou de dormir?", entry.sleepEndPlace, [
          ["lap", "Colo"],
          ["crib-help", "Berço com ajuda"],
          ["crib-alone", "Berço sozinha"]
        ])}
        ${diaryChoiceGroup(id, "wakeMood", "Humor ao acordar", entry.wakeMood, [
          ["happy", "Feliz"],
          ["calm", "Calma"],
          ["upset", "Irritada"],
          ["crying", "Chorando"]
        ])}
        <label>
          Tempo para dormir (min)
          <input type="number" min="0" max="90" inputmode="numeric" value="${escapeAttribute(entry.sleepLatency || "")}" data-diary-id="${escapeAttribute(id)}" data-diary-field="sleepLatency">
        </label>
        ${diaryChoiceGroup(id, "pacifier", "Usou chupeta para dormir?", entry.pacifier, [
          ["yes", "Sim"],
          ["no", "Não"]
        ])}
        ${diaryChoiceGroup(id, "pacifierWake", "Acordou quando caiu?", entry.pacifierWake, [
          ["yes", "Sim"],
          ["no", "Não"]
        ])}
        <label>
          Duração da soneca
          <input type="text" value="${formatDuration(safeDuration(nap))}" readonly>
        </label>
        <label>
          Janela de sono usada
          <input type="text" value="${formatDuration(wakeWindowUsed)}" readonly>
        </label>
        <label>
          Mamada antes da soneca
          <input type="text" value="${escapeAttribute(feedingBeforeNapLabel(nap))}" readonly>
        </label>
      </div>
      <div class="diary-help-block">
        <span>Tipo de ajuda</span>
        <div class="diary-help-grid">
          ${helpTypeOptions(entry.helpTypes, id)}
        </div>
      </div>
    </article>
  `;
}

function sleepDiaryEntryCompleted(entry) {
  return Boolean(entry && entry.sleepEndPlace && entry.wakeMood);
}

function diaryChoiceGroup(id, field, label, currentValue, options) {
  return `
    <div class="diary-choice-field">
      <span>${label}</span>
      <div class="diary-choice-group" role="group" aria-label="${escapeAttribute(label)}">
        ${options.map(([value, text]) => `
          <button
            class="diary-choice${currentValue === value ? " is-selected" : ""}"
            type="button"
            data-diary-id="${escapeAttribute(id)}"
            data-diary-field="${escapeAttribute(field)}"
            data-diary-value="${escapeAttribute(value)}"
            aria-pressed="${currentValue === value ? "true" : "false"}"
          >${text}</button>
        `).join("")}
      </div>
    </div>
  `;
}

function legacySleepEndPlace(value) {
  if (value === "yes") return "crib-help";
  if (value === "no") return "lap";
  if (value === "crib") return "crib-help";
  return "";
}

function helpTypeOptions(selected, napId) {
  const selectedSet = new Set(Array.isArray(selected) ? selected : []);
  return [
    ["lap", "Colo"],
    ["rocking", "Balanço"],
    ["chest-hand", "Mão no peito"],
    ["pacifier", "Chupeta"],
    ["voice", "Voz"],
    ["shush", "Shhhh"]
  ].map(([value, label]) => `
    <label class="diary-help-option">
      <input type="checkbox" value="${value}" data-diary-id="${escapeAttribute(napId)}" data-diary-help="true"${selectedSet.has(value) ? " checked" : ""}>
      <span>${label}</span>
    </label>
  `).join("");
}

function wakeWindowUsedForNap(nap) {
  const start = new Date(nap.start);
  if (Number.isNaN(start.getTime())) return 0;
  const sameDayNaps = state.naps
    .filter((item) => recordDateInputValue(item) === recordDateInputValue(nap))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const index = sameDayNaps.findIndex((item) => napIdentity(item) === napIdentity(nap));
  const previousNap = index > 0 ? sameDayNaps[index - 1] : null;
  const previousWake = previousNap
    ? new Date(previousNap.end)
    : dateAtTime(recordDateInputValue(nap), nap.dayStart || state.dayStart || state.lastWake || DEFAULT_DAY_START);
  if (!(previousWake instanceof Date) || Number.isNaN(previousWake.getTime())) return 0;
  return Math.max(0, Math.round((start - previousWake) / 60000));
}

function currentCycleAwakeMinutes() {
  const cycleStart = currentCycleStartDate();
  const cycleEnd = state.activeNightStart ? new Date(state.activeNightStart) : new Date();
  if (!(cycleStart instanceof Date) || Number.isNaN(cycleStart.getTime()) || Number.isNaN(cycleEnd.getTime()) || cycleEnd <= cycleStart) {
    return 0;
  }
  const elapsed = Math.round((cycleEnd - cycleStart) / 60000);
  const finishedNapSleep = napsToday().reduce((sum, nap) => sum + safeDuration(nap), 0);
  const activeNapSleep = state.activeNapStart ? minutesSinceDate(state.activeNapStart) : 0;
  return Math.max(0, elapsed - finishedNapSleep - activeNapSleep);
}

function profileGeneralMoodLabel(naps) {
  const counts = { good: 0, neutral: 0, bad: 0 };
  naps.forEach((nap) => {
    const diaryMood = sleepDiaryEntry(napIdentity(nap)).wakeMood;
    const mood = String(diaryMood || nap.mood || "").toLowerCase();
    if (["happy", "calm", "good", "bem humorado"].includes(mood)) counts.good += 1;
    else if (["upset", "crying", "bad", "mau humorado"].includes(mood)) counts.bad += 1;
    else if (["neutral", "neutro"].includes(mood)) counts.neutral += 1;
  });
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!ranked[0][1]) return "-";
  if (ranked[0][0] === "good") return "Bom";
  if (ranked[0][0] === "bad") return "Ruim";
  return "Neutro";
}

function profileAssistantObservation(naps) {
  const ordered = naps.slice().sort((a, b) => new Date(a.start) - new Date(b.start));
  if (!ordered.length) return "Sem sonecas finalizadas neste ciclo ainda.";

  const resisted = ordered
    .map((nap, index) => ({ nap, index, latency: Number(sleepDiaryEntry(napIdentity(nap)).sleepLatency) || 0 }))
    .find((item) => item.latency >= 20);
  const longNap = ordered
    .map((nap, index) => ({ nap, index, duration: safeDuration(nap) }))
    .filter((item) => item.duration >= 90)
    .sort((a, b) => b.duration - a.duration)[0];
  if (resisted && longNap && longNap.index > resisted.index) {
    return `Resistiu a ${ordinalFeminine(resisted.index + 1)} soneca, mas compensou com ${formatDuration(longNap.duration)} depois.`;
  }

  const napDurations = ordered.map((nap, index) => ({ nap, index, duration: safeDuration(nap) }));
  const shortThenLong = napDurations.find((item, index) => {
    return item.duration < 35 && napDurations.slice(index + 1).some((later) => later.duration >= 80);
  });
  if (shortThenLong) {
    const laterLong = napDurations.slice(shortThenLong.index + 1).find((item) => item.duration >= 80);
    return `A ${ordinalFeminine(shortThenLong.index + 1)} soneca foi curta (${shortThenLong.duration}min), mas ela compensou depois com ${formatDuration(laterLong.duration)}.`;
  }

  const lastNap = napDurations[napDurations.length - 1];
  if (lastNap && lastNap.duration < 35) {
    return `A ultima soneca foi curta (${lastNap.duration}min), entao antecipei a proxima janela em cerca de 20min.`;
  }

  const wakeWindowsUsed = ordered.map(wakeWindowUsedForNap).filter((value) => value > 0);
  if (wakeWindowsUsed.length >= 2) {
    const averageWindow = Math.round(wakeWindowsUsed.reduce((sum, value) => sum + value, 0) / wakeWindowsUsed.length);
    return `Hoje a janela real media esta em ${formatDuration(averageWindow)} antes das sonecas.`;
  }

  return "Registre tempo para adormecer e humor para o assistente comparar melhor.";
}

function dateAtTime(dateValue, timeValue) {
  const [year, month, day] = String(dateValue || "").split("-").map(Number);
  const [hour, minute] = String(timeValue || "").split(":").map(Number);
  if (!year || !month || !day || !Number.isFinite(hour) || !Number.isFinite(minute)) return null;
  return new Date(year, month - 1, day, hour, minute, 0);
}

function feedingBeforeNapLabel(nap) {
  const start = new Date(nap.start);
  if (Number.isNaN(start.getTime())) return "Não mamou";
  const previousFeeding = state.feedings
    .map((feeding) => ({ ...feeding, atDate: new Date(feeding.at) }))
    .filter((feeding) => !Number.isNaN(feeding.atDate.getTime()) && feeding.atDate <= start)
    .sort((a, b) => b.atDate - a.atDate)[0];
  if (!previousFeeding) return "Não mamou";
  const minutes = Math.max(0, Math.round((start - previousFeeding.atDate) / 60000));
  if (minutes <= 5) return "Mamou imediatamente antes";
  if (minutes <= 20) return "Mamou há 15 min";
  if (minutes <= 45) return "Mamou há 30 min";
  return `Mamou há ${formatDuration(minutes)}`;
}

function sleepDiaryEntry(id) {
  state.sleepDiary = state.sleepDiary || {};
  const entry = state.sleepDiary[id] || {};
  return {
    sleepEndPlace: entry.sleepEndPlace || legacySleepEndPlace(entry.crib),
    cribHelp: entry.cribHelp || "",
    wakeMood: entry.wakeMood || "",
    sleepLatency: Number.isFinite(Number(entry.sleepLatency)) ? String(Number(entry.sleepLatency)) : "",
    helpTypes: Array.isArray(entry.helpTypes) ? entry.helpTypes : [],
    crib: entry.crib || "",
    pacifier: entry.pacifier || "",
    pacifierWake: entry.pacifierWake || "",
    synced: entry.synced === true
  };
}

function handleSleepDiaryOptionClick(event) {
  const button = event.target.closest("[data-diary-value]");
  if (!button) return;

  const id = button.dataset.diaryId;
  const field = button.dataset.diaryField;
  const value = button.dataset.diaryValue;
  if (!id || !field) return;

  state.sleepDiary = state.sleepDiary || {};
  state.sleepDiary[id] = {
    ...sleepDiaryEntry(id),
    [field]: value,
    synced: false
  };
  saveState();
  renderSleepDiary();
  syncSleepDiaryEntryToSheet(id);
}

function handleSleepDiaryChange(event) {
  if (event.target?.dataset?.diaryHelp) {
    handleSleepDiaryHelpChange(event);
    return;
  }

  const field = event.target?.dataset?.diaryField;
  const id = event.target?.dataset?.diaryId;
  if (!field || !id) return;

  state.sleepDiary = state.sleepDiary || {};
  state.sleepDiary[id] = {
    ...sleepDiaryEntry(id),
    [field]: event.target.value,
    synced: false
  };
  saveState();
  renderSleepDiary();
  syncSleepDiaryEntryToSheet(id);
}

function handleSleepDiaryHelpChange(event) {
  const id = event.target?.dataset?.diaryId;
  const value = event.target?.value;
  if (!id || !value) return;

  const entry = sleepDiaryEntry(id);
  const selected = new Set(entry.helpTypes || []);
  if (event.target.checked) {
    selected.add(value);
  } else {
    selected.delete(value);
  }

  state.sleepDiary = state.sleepDiary || {};
  state.sleepDiary[id] = {
    ...entry,
    helpTypes: Array.from(selected),
    synced: false
  };
  saveState();
  renderSleepDiary();
  syncSleepDiaryEntryToSheet(id);
}

function renderSleepDiaryStats(naps) {
  const entries = naps.map((nap) => sleepDiaryEntry(napIdentity(nap)));
  const filledPlace = entries.filter((entry) => entry.sleepEndPlace).length;
  const cribEnd = entries.filter((entry) => entry.sleepEndPlace === "crib-help" || entry.sleepEndPlace === "crib-alone").length;
  const cribHelpYes = entries.filter((entry) => entry.sleepEndPlace === "crib-help").length;
  const cribAlone = entries.filter((entry) => entry.sleepEndPlace === "crib-alone").length;
  const sleepLatencies = entries.map((entry) => Number(entry.sleepLatency)).filter((value) => Number.isFinite(value) && value > 0);
  const avgLatency = sleepLatencies.length ? Math.round(sleepLatencies.reduce((sum, value) => sum + value, 0) / sleepLatencies.length) : 0;
  const pacifierYes = entries.filter((entry) => entry.pacifier === "yes").length;
  const pacifierWakeYes = entries.filter((entry) => entry.pacifierWake === "yes").length;
  const avgDuration = Math.round(naps.reduce((sum, nap) => sum + safeDuration(nap), 0) / naps.length);
  const cribRate = filledPlace ? Math.round((cribEnd / filledPlace) * 100) : 0;
  const completed = entries.filter(sleepDiaryEntryCompleted).length;

  els.diaryStats.innerHTML = `
    <div><span>Diário preenchido</span><strong>${completed}/${naps.length}</strong></div>
    <div><span>Pendentes</span><strong>${Math.max(0, naps.length - completed)}</strong></div>
    <div><span>Sonecas</span><strong>${naps.length}</strong></div>
    <div><span>Média</span><strong>${formatDuration(avgDuration)}</strong></div>
    <div><span>Terminou no berço</span><strong>${filledPlace ? `${cribRate}%` : "-"}</strong></div>
    <div><span>Berço sozinha</span><strong>${cribAlone}</strong></div>
    <div><span>Tempo p/ dormir</span><strong>${avgLatency ? `${avgLatency}min` : "-"}</strong></div>
    <div><span>Com chupeta</span><strong>${pacifierYes}</strong></div>
    <div><span>Acordou sem chupeta</span><strong>${pacifierWakeYes}</strong></div>
  `;

  els.diaryTips.innerHTML = sleepDiaryTips(naps, entries, avgDuration, cribRate, pacifierYes, pacifierWakeYes, cribHelpYes, cribAlone, avgLatency);
}

function sleepDiaryTips(naps, entries, avgDuration, cribRate, pacifierYes, pacifierWakeYes, cribHelpYes, cribAlone, avgLatency) {
  const shortNaps = naps.filter((nap) => safeDuration(nap) < 35).length;
  const longNaps = naps.filter((nap) => safeDuration(nap) >= 75).length;
  const pacifierNoWake = entries.filter((entry) => entry.pacifier === "yes" && entry.pacifierWake === "no").length;
  const filled = entries.filter((entry) => entry.sleepEndPlace || entry.wakeMood || entry.sleepLatency || entry.helpTypes.length || entry.pacifier || entry.pacifierWake).length;
  const tips = [];

  if (!filled) {
    tips.push("Preencha onde a soneca terminou e se precisou de ajuda no berço para o diário começar a apontar padrões.");
  }
  if (shortNaps) {
    tips.push(`${shortNaps} soneca${shortNaps === 1 ? "" : "s"} curta${shortNaps === 1 ? "" : "s"} hoje. Se ela despertar perto de 30 minutos, tente manter pouca luz, pouco estímulo e ajudar no berço antes de tirar do ambiente de sono.`);
  }
  if (cribAlone) {
    tips.push(`${cribAlone} soneca${cribAlone === 1 ? "" : "s"} já terminou no berço sozinha. Esse é o principal sinal de progresso do treino.`);
  } else if (cribRate >= 70 && filled) {
    tips.push("A maior parte das sonecas já termina no berço. Continue reduzindo o balanço aos poucos e mantenha a mesma sequência antes de cada soneca.");
  } else if (filled) {
    tips.push("A transição ainda está mais no colo. Um bom próximo passo é desacelerar o balanço antes de dormir totalmente e tentar finalizar no berço com apoio.");
  }
  if (cribHelpYes) {
    tips.push(`Ela precisou de ajuda no berço em ${cribHelpYes} soneca${cribHelpYes === 1 ? "" : "s"}. Observe quais ajudas funcionam melhor: mão firme, voz baixa, reposicionar ou pausa curta antes de intervir.`);
  }
  if (avgLatency) {
    tips.push(`Tempo médio para dormir hoje: ${avgLatency} min. Se esse número cair mesmo com sonecas parecidas, também é evolução.`);
  }
  if (pacifierNoWake) {
    tips.push(`A chupeta ajudou a iniciar o sono e ela continuou dormindo quando caiu em ${pacifierNoWake} soneca${pacifierNoWake === 1 ? "" : "s"}. Isso sugere apoio inicial, não dependência forte para manter o sono.`);
  }
  if (pacifierWakeYes) {
    tips.push(`Ela acordou quando a chupeta caiu em ${pacifierWakeYes} soneca${pacifierWakeYes === 1 ? "" : "s"}. Nesses casos, observe se vale recolocar com pouca intervenção ou tentar acalmar primeiro com toque e voz baixa.`);
  }
  if (longNaps) {
    tips.push("Houve soneca com ciclo emendado. Anote o que foi diferente nesse momento para repetir amanhã.");
  }

  return `<strong>Estatísticas e dicas</strong>${tips.map((tip) => `<p>${tip}</p>`).join("")}`;
}

function renderActivities() {
  if (!els.activityList) return;
  const age = currentBabyAgeMonths();
  const group = activityCatalog.find((item) => age >= item.minAge && age <= item.maxAge) || activityCatalog[activityCatalog.length - 1];
  const name = babyDisplayName();
  const ageText = `${age} ${age === 1 ? "mês" : "meses"}`;

  els.activityAgeLabel.textContent = `${name}: ${ageText}. ${safeTummyTimeSuggestionText()}`;
  els.activityList.innerHTML = group.items.map((activity) => `
    <article class="activity-card">
      <div>
        <span>${activity.area}</span>
        <strong>${activity.title}</strong>
      </div>
      <small>${activity.time}</small>
      <p>${activity.description}</p>
    </article>
  `).join("");
}

function safeTummyTimeSuggestionText() {
  try {
    return tummyTimeSuggestionText();
  } catch {
    return "Tummy time: tente blocos curtos quando ela estiver acordada, calma e sem sinais de sono.";
  }
}

function tummyTimeSuggestionText() {
  const suggestions = tummyTimeSuggestionMinutes().map(minutesToTime);
  if (!suggestions.length) {
    return "Tummy time: tente blocos curtos quando ela estiver acordada, calma e sem sinais de sono.";
  }
  return `Tummy time sugerido hoje: ${suggestions.join(", ")}. Evite fazer logo depois da mamada ou perto da janela de sono.`;
}

function tummyTimeSuggestions() {
  return tummyTimeSuggestionMinutes().map(minutesToTime);
}

function tummyTimeSuggestionMinutes() {
  const candidates = [];
  const addCandidate = (minutes) => {
    const normalized = normalizeDayMinutes(minutes);
    if (!candidates.some((item) => Math.abs(item - normalized) < 25)) candidates.push(normalized);
  };

  const dayStart = safeTimeToMinutes(state.dayStart || state.lastWake, timeToMinutes(DEFAULT_DAY_START));
  addCandidate(dayStart + 35);
  feedingsToday()
    .slice()
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 2)
    .forEach((feeding) => addCandidate(dateToDayMinutes(new Date(feeding.at)) + 25));
  napsToday()
    .slice()
    .sort((a, b) => new Date(b.end) - new Date(a.end))
    .slice(0, 2)
    .forEach((nap) => addCandidate(dateToDayMinutes(new Date(nap.end)) + 20));

  const prediction = calculatePrediction();
  const bedtime = safeTimeToMinutes(state.bedtime, 19 * 60 + 30);
  const now = nowMinutes();
  const doneToday = tummyTimesToday().map((item) => dateToDayMinutes(new Date(item.at)));
  return candidates
    .filter((minutes) => minutes >= now - 30)
    .filter((minutes) => Math.abs(minutes - prediction.start) > 35 && Math.abs(minutes - prediction.target) > 35)
    .filter((minutes) => minutes < bedtime - 45)
    .filter((minutes) => !doneToday.some((doneAt) => Math.abs(doneAt - minutes) < 45))
    .sort((a, b) => a - b)
    .slice(0, 3);
}

function renderReport() {
  const days = reportWeekDays(reportWeekStart);
  const activeDays = days.filter((day) => day.napCount || day.daySleep || day.nightSleep || day.feedingCount || day.diaperCount);
  const previousWeekStart = addDays(reportWeekStart, -7);
  const previousDays = reportWeekDays(previousWeekStart);
  const previousActiveDays = previousDays.filter((day) => day.napCount || day.daySleep || day.nightSleep || day.feedingCount || day.diaperCount);
  const divisor = activeDays.length || 1;
  const avgNapCount = activeDays.reduce((sum, day) => sum + day.napCount, 0) / divisor;
  const avgDaySleep = activeDays.reduce((sum, day) => sum + day.daySleep, 0) / divisor;
  const avgNightSleep = activeDays.reduce((sum, day) => sum + day.nightSleep, 0) / divisor;
  const avgTotalSleep = activeDays.reduce((sum, day) => sum + day.totalSleep, 0) / divisor;
  const avgFeedingCount = activeDays.reduce((sum, day) => sum + day.feedingCount, 0) / divisor;
  const avgDiaperCount = activeDays.reduce((sum, day) => sum + day.diaperCount, 0) / divisor;
  const avgPoopCount = activeDays.reduce((sum, day) => sum + day.poopCount, 0) / divisor;
  const avgPeeOnlyCount = activeDays.reduce((sum, day) => sum + day.peeOnlyCount, 0) / divisor;
  const avgPoopOnlyCount = activeDays.reduce((sum, day) => sum + day.poopOnlyCount, 0) / divisor;
  const avgBothDiaperCount = activeDays.reduce((sum, day) => sum + day.bothDiaperCount, 0) / divisor;
  const avgDayAwake = activeDays.reduce((sum, day) => sum + day.dayAwake, 0) / divisor;
  const wakeWindowDays = activeDays.filter((day) => day.avgWakeWindowUsed);
  const avgWakeWindowReal = wakeWindowDays.reduce((sum, day) => sum + day.avgWakeWindowUsed, 0) / (wakeWindowDays.length || 1);
  const latencyDays = activeDays.filter((day) => day.avgSleepLatency);
  const avgSleepLatencyReport = latencyDays.reduce((sum, day) => sum + day.avgSleepLatency, 0) / (latencyDays.length || 1);
  const lastWindowDays = activeDays.filter((day) => day.lastWindowBeforeNight);
  const avgLastWindowBeforeNight = lastWindowDays.reduce((sum, day) => sum + day.lastWindowBeforeNight, 0) / (lastWindowDays.length || 1);
  const avgNightWakeCount = activeDays.reduce((sum, day) => sum + day.nightWakeCount, 0) / divisor;
  const goalDays = activeDays.filter((day) => day.napGoalPercent);
  const avgNapGoal = goalDays.reduce((sum, day) => sum + day.napGoalPercent, 0) / (goalDays.length || 1);
  const weekEnd = addDays(reportWeekStart, 6);

  els.reportWeekLabel.textContent = `${shortDateLabel(reportWeekStart)} - ${shortDateLabel(weekEnd)}`;
  if (els.reportDate) els.reportDate.value = dateInputValue(reportWeekStart);
  els.avgNapCount.textContent = activeDays.length ? avgNapCount.toFixed(1).replace(".", ",") : "0";
  els.avgDaySleep.textContent = formatDuration(Math.round(avgDaySleep));
  els.avgNightSleep.textContent = formatDuration(Math.round(avgNightSleep));
  els.avgTotalSleep.textContent = formatDuration(Math.round(avgTotalSleep));
  if (els.avgFeedingCount) els.avgFeedingCount.textContent = activeDays.length ? avgFeedingCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgDiaperCount) els.avgDiaperCount.textContent = activeDays.length ? avgDiaperCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgPoopCount) els.avgPoopCount.textContent = activeDays.length ? avgPoopCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgPeeOnlyCount) els.avgPeeOnlyCount.textContent = activeDays.length ? avgPeeOnlyCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgPoopOnlyCount) els.avgPoopOnlyCount.textContent = activeDays.length ? avgPoopOnlyCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgBothDiaperCount) els.avgBothDiaperCount.textContent = activeDays.length ? avgBothDiaperCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgDayAwake) els.avgDayAwake.textContent = activeDays.length ? formatDuration(Math.round(avgDayAwake)) : "0h";
  if (els.avgWakeWindowReal) els.avgWakeWindowReal.textContent = wakeWindowDays.length ? formatDuration(Math.round(avgWakeWindowReal)) : "-";
  if (els.avgSleepLatencyReport) els.avgSleepLatencyReport.textContent = latencyDays.length ? `${Math.round(avgSleepLatencyReport)}min` : "-";
  if (els.wakeMoodReport) els.wakeMoodReport.textContent = dominantWakeMoodLabel(activeDays) || "-";
  if (els.avgLastWindowBeforeNight) els.avgLastWindowBeforeNight.textContent = lastWindowDays.length ? formatDuration(Math.round(avgLastWindowBeforeNight)) : "-";
  if (els.avgNightWakeCount) els.avgNightWakeCount.textContent = activeDays.length ? avgNightWakeCount.toFixed(1).replace(".", ",") : "0";
  if (els.avgNapGoal) els.avgNapGoal.textContent = goalDays.length ? `${Math.round(avgNapGoal)}%` : "0%";
  renderReportReading(activeDays, previousActiveDays, previousWeekStart);
  els.reportSummary.textContent = activeDays.length
    ? reportSummaryText(activeDays)
    : "Sem registros suficientes para calcular a media.";

  renderSleepReportChart(days);
}

function renderReportReading(activeDays, previousActiveDays, previousWeekStart) {
  if (!els.reportReadingTitle || !els.reportReadingCopy || !els.reportTrendGrid) return;

  const previousWeekEnd = addDays(previousWeekStart, 6);
  if (els.reportComparisonLabel) {
    els.reportComparisonLabel.textContent = `Comparado a ${shortDateLabel(previousWeekStart)} - ${shortDateLabel(previousWeekEnd)}`;
  }

  if (activeDays.length < 2) {
    els.reportReading.dataset.state = "limited";
    els.reportReadingTitle.textContent = activeDays.length ? "Semana ainda incompleta" : "Ainda sem dados suficientes";
    els.reportReadingCopy.textContent = activeDays.length
      ? "Há somente um dia com registros. Com dois ou mais dias, as tendências começam a aparecer."
      : "Registre pelo menos dois dias para identificar mudanças na rotina.";
    els.reportTrendGrid.replaceChildren();
    return;
  }

  if (previousActiveDays.length < 2) {
    els.reportReading.dataset.state = "limited";
    els.reportReadingTitle.textContent = "Primeira semana para comparação";
    els.reportReadingCopy.textContent = "A rotina desta semana já está resumida abaixo. Faltam registros na semana anterior para mostrar o que mudou.";
    renderReportTrendCards([
      reportTrendCard("Sono total", reportAverage(activeDays, "totalSleep"), "Média por dia", "duration", "neutral"),
      reportTrendCard("Sono diurno", reportAverage(activeDays, "daySleep"), "Média por dia", "duration", "neutral"),
      reportTrendCard("Sonecas", reportAverage(activeDays, "napCount"), "Média por dia", "decimal", "neutral")
    ]);
    return;
  }

  const totalDelta = reportAverage(activeDays, "totalSleep") - reportAverage(previousActiveDays, "totalSleep");
  const dayDelta = reportAverage(activeDays, "daySleep") - reportAverage(previousActiveDays, "daySleep");
  const totalDirection = reportTrendDirection(totalDelta, 20);

  els.reportReading.dataset.state = totalDirection;
  els.reportReadingTitle.textContent = totalDirection === "up"
    ? "Mais sono registrado nesta semana"
    : totalDirection === "down"
      ? "Menos sono registrado nesta semana"
      : "Sono total parecido com a semana anterior";
  els.reportReadingCopy.textContent = "Compare as médias por dia. As setas mostram apenas mudanças nos registros, sem indicar sozinhas se a rotina está melhor ou pior.";

  renderReportTrendCards([
    reportTrendCard("Sono total", totalDelta, "por dia", "delta-duration", totalDirection),
    reportTrendCard("Sono diurno", dayDelta, "por dia", "delta-duration", reportTrendDirection(dayDelta, 15)),
    reportTrendCard("Sonecas", reportAverage(activeDays, "napCount") - reportAverage(previousActiveDays, "napCount"), "por dia", "delta-decimal", "neutral")
  ]);
}

function reportAverage(days, property) {
  return days.length ? days.reduce((sum, day) => sum + Number(day[property] || 0), 0) / days.length : 0;
}

function reportTrendDirection(delta, tolerance) {
  if (delta > tolerance) return "up";
  if (delta < -tolerance) return "down";
  return "stable";
}

function reportTrendCard(label, value, detail, format, direction) {
  return { label, value, detail, format, direction };
}

function renderReportTrendCards(cards) {
  if (!els.reportTrendGrid) return;
  els.reportTrendGrid.innerHTML = cards.map((card) => {
    const isDelta = card.format === "delta-duration";
    const isDecimalDelta = card.format === "delta-decimal";
    const rounded = Math.round(card.value);
    const displayValue = card.format === "decimal"
      ? card.value.toFixed(1).replace(".", ",")
      : isDecimalDelta
        ? `${card.value > 0 ? "+" : card.value < 0 ? "−" : ""}${Math.abs(card.value).toFixed(1).replace(".", ",")}`
      : isDelta
        ? `${rounded > 0 ? "+" : rounded < 0 ? "−" : ""}${formatDuration(Math.abs(rounded))}`
        : formatDuration(rounded);
    const symbol = card.direction === "up" ? "↑" : card.direction === "down" ? "↓" : "→";
    return `<div class="report-trend-card ${card.direction}">
      <span>${card.label}</span>
      <strong><i aria-hidden="true">${symbol}</i>${displayValue}</strong>
      <small>${card.detail}</small>
    </div>`;
  }).join("");
}

function reportWeekDays(startDate) {
  const days = [];

  for (let offset = 0; offset < 7; offset += 1) {
    const date = addDays(startDate, offset);
    const key = dateInputValue(date);
    const naps = state.naps.filter((nap) => recordDateInputValue(nap) === key);
    const nights = reportNightsForDay(key);
    const feedings = state.feedings.filter((feeding) => recordDateInputValue({ start: feeding.at }) === key);
    const diapers = state.diapers.filter((diaper) => recordDateInputValue({ start: diaper.at }) === key);
    const peeOnlyCount = diapers.filter((diaper) => diaperTypeKey(diaper.type) === "pee").length;
    const poopOnlyCount = diapers.filter((diaper) => diaperTypeKey(diaper.type) === "poop").length;
    const poopBombCount = diapers.filter((diaper) => diaperTypeKey(diaper.type) === "poop-bomb").length;
    const bothDiaperCount = diapers.filter((diaper) => diaperTypeKey(diaper.type) === "both").length;
    const daySleep = naps.reduce((sum, nap) => sum + safeDuration(nap), 0);
    const nightSleep = nights.reduce((sum, night) => sum + nightDuration(night), 0);
    const nightAwake = nights.reduce((sum, night) => sum + nightAwakeMinutes(night), 0);
    const napDurations = naps
      .slice()
      .sort((a, b) => new Date(a.start) - new Date(b.start))
      .map((nap) => safeDuration(nap));
    const dayWakeCount = naps.length;
    const nightWakeCount = nights.reduce((sum, night) => sum + normalizeAwakenings(night.awakenings || []).length, 0);
    const napGoalPercents = naps.map((nap, index) => {
      const goal = Number(nap.goalDuration) || napGoalMinutesForIndex(index + 1);
      return Number(nap.goalPercent) || napGoalPercent(safeDuration(nap), goal);
    });
    const averageNapGoalPercent = napGoalPercents.length
      ? Math.round(napGoalPercents.reduce((sum, value) => sum + value, 0) / napGoalPercents.length)
      : 0;
    const diaryEntries = naps.map((nap) => sleepDiaryEntry(napIdentity(nap)));
    const wakeWindowsUsed = naps.map(wakeWindowUsedForNap).filter((value) => value > 0);
    const diaryFilled = diaryEntries.filter((entry) => (
      entry.sleepEndPlace || entry.wakeMood || entry.sleepLatency || entry.helpTypes.length || entry.pacifier || entry.pacifierWake
    )).length;
    const cribEnd = diaryEntries.filter((entry) => entry.sleepEndPlace === "crib-help" || entry.sleepEndPlace === "crib-alone").length;
    const cribHelpYes = diaryEntries.filter((entry) => entry.sleepEndPlace === "crib-help").length;
    const cribAlone = diaryEntries.filter((entry) => entry.sleepEndPlace === "crib-alone").length;
    const pacifierYes = diaryEntries.filter((entry) => entry.pacifier === "yes").length;
    const pacifierWakeYes = diaryEntries.filter((entry) => entry.pacifierWake === "yes").length;
    const pacifierNoWake = diaryEntries.filter((entry) => entry.pacifier === "yes" && entry.pacifierWake === "no").length;
    const sleepLatencies = diaryEntries.map((entry) => Number(entry.sleepLatency)).filter((value) => Number.isFinite(value) && value > 0);
    const avgWakeWindowUsed = wakeWindowsUsed.length
      ? Math.round(wakeWindowsUsed.reduce((sum, value) => sum + value, 0) / wakeWindowsUsed.length)
      : 0;
    const avgSleepLatency = sleepLatencies.length
      ? Math.round(sleepLatencies.reduce((sum, value) => sum + value, 0) / sleepLatencies.length)
      : 0;
    const lastWindowBeforeNight = lastWakeWindowBeforeNightForDay(key, naps, nights);
    const dayAwake = dayAwakeMinutesForReportDay(key, naps, nights, daySleep);
    const wakeMoodCounts = countWakeMoods(diaryEntries, naps);

    days.push({
      key,
      label: shortWeekdayLabel(date),
      napCount: naps.length,
      feedingCount: feedings.length,
      diaperCount: diapers.length,
      peeOnlyCount,
      poopOnlyCount,
      poopBombCount,
      bothDiaperCount,
      poopCount: poopOnlyCount + poopBombCount + bothDiaperCount,
      feedingInterval: averageFeedingInterval(feedings),
      napGoalPercent: averageNapGoalPercent,
      napDurations,
      diaryFilled,
      cribEnd,
      cribHelpYes,
      cribAlone,
      pacifierYes,
      pacifierWakeYes,
      pacifierNoWake,
      avgWakeWindowUsed,
      avgSleepLatency,
      lastWindowBeforeNight,
      dayAwake,
      wakeMoodCounts,
      dayWakeCount,
      nightWakeCount,
      daySleep,
      nightSleep,
      nightAwake,
      totalSleep: SleepCalculations.totalEffectiveSleep(daySleep, nightSleep)
    });
  }

  return days;
}

function reportNightsForDay(dayKey) {
  const nights = state.nights
    .filter((night) => recordDateInputValue({ ...night, start: night.end }) === dayKey)
    .map((night) => ({
      ...night,
      startTime: new Date(night.start).getTime(),
      endTime: new Date(night.end).getTime()
    }))
    .filter((night) => Number.isFinite(night.startTime) && Number.isFinite(night.endTime) && night.endTime > night.startTime)
    .sort((a, b) => a.startTime - b.startTime);

  const merged = [];
  nights.forEach((night) => {
    const last = merged[merged.length - 1];
    if (!last || night.startTime >= last.endTime) {
      merged.push(night);
      return;
    }

    const sameWindow = Math.abs(night.startTime - last.startTime) <= 15 * 60000
      && Math.abs(night.endTime - last.endTime) <= 15 * 60000;
    if (sameWindow) {
      const nightHasAwake = hasNightAwakeInfo(night);
      const lastHasAwake = hasNightAwakeInfo(last);
      if ((nightHasAwake && !lastHasAwake) || (nightHasAwake === lastHasAwake && nightDuration(night) < nightDuration(last))) {
        merged[merged.length - 1] = night;
      }
      return;
    }

    if (nightDuration(night) > nightDuration(last)) {
      merged[merged.length - 1] = night;
    }
  });

  return merged;
}

function lastWakeWindowBeforeNightForDay(dayKey, naps, nights) {
  const orderedNaps = naps
    .slice()
    .sort((a, b) => new Date(a.end) - new Date(b.end));
  const night = nightStartingOnDay(dayKey, nights);
  if (!orderedNaps.length || !night) return 0;

  const lastNapEnd = new Date(orderedNaps[orderedNaps.length - 1].end);
  const nightStart = new Date(night.start);
  if (Number.isNaN(lastNapEnd.getTime()) || Number.isNaN(nightStart.getTime()) || nightStart <= lastNapEnd) return 0;
  return Math.round((nightStart - lastNapEnd) / 60000);
}

function nightStartingOnDay(dayKey, fallbackNights = []) {
  const nights = [
    ...fallbackNights,
    ...state.nights.filter((night) => dateInputValue(new Date(night.start)) === dayKey)
  ]
    .filter((night) => !Number.isNaN(new Date(night.start).getTime()))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  return nights[0] || null;
}

function dayAwakeMinutesForReportDay(dayKey, naps, nights, daySleep) {
  const dayStart = dateAtTime(dayKey, state.dayStart || state.lastWake || DEFAULT_DAY_START);
  if (!dayStart) return 0;

  const night = nightStartingOnDay(dayKey, nights);
  const latestNapEnd = naps
    .map((nap) => new Date(nap.end))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b - a)[0];
  const todayKey = dateInputValue(new Date());
  const fallbackEnd = dayKey === todayKey ? new Date() : latestNapEnd;
  const dayEnd = night ? new Date(night.start) : fallbackEnd;
  if (!dayEnd || Number.isNaN(dayEnd.getTime()) || dayEnd <= dayStart) return 0;
  return Math.max(0, Math.round((dayEnd - dayStart) / 60000) - Math.round(daySleep || 0));
}

function countWakeMoods(entries, naps = []) {
  const counts = {};
  entries.forEach((entry, index) => {
    const mood = entry.wakeMood || naps[index]?.mood || "";
    if (!mood) return;
    counts[mood] = (counts[mood] || 0) + 1;
  });
  return counts;
}

function dominantWakeMoodLabel(days) {
  const totals = {};
  days.forEach((day) => {
    Object.entries(day.wakeMoodCounts || {}).forEach(([mood, count]) => {
      totals[mood] = (totals[mood] || 0) + count;
    });
  });
  const winner = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
  return winner ? wakeMoodLabel(winner[0]) || moodLabel(winner[0]) : "";
}

function nightDuration(night) {
  return SleepCalculations.effectiveNightMinutes(night);
}

function hasNightAwakeInfo(night) {
  return nightAwakeMinutes(night) > 0;
}

function nightAwakeMinutes(night, elapsedMinutes = null) {
  return SleepCalculations.nightAwakeMinutes(night, elapsedMinutes);
}

function awakeDurationFromNightNote(note) {
  return SleepCalculations.awakeMinutesFromNote(note);
}

function averageFeedingInterval(feedings) {
  const times = feedings
    .map((feeding) => new Date(feeding.at).getTime())
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  if (times.length < 2) return 0;
  const intervals = [];
  for (let index = 1; index < times.length; index += 1) {
    const minutes = Math.round((times[index] - times[index - 1]) / 60000);
    if (minutes > 10 && minutes < 8 * 60) intervals.push(minutes);
  }
  return intervals.length ? Math.round(intervals.reduce((sum, value) => sum + value, 0) / intervals.length) : 0;
}

function reportSummaryText(activeDays) {
  return `${activeDays.length} dia${activeDays.length === 1 ? "" : "s"} com registros nesta semana. As barras mostram cada dia; as médias acima consideram apenas dias com registros.`;
}

function handleReportFilterClick(event) {
  const shiftButton = event.target.closest("[data-report-shift]");
  const currentButton = event.target.closest("[data-report-current]");
  if (!shiftButton && !currentButton) return;

  event.preventDefault();
  event.stopPropagation();

  if (shiftButton) {
    shiftReportWeek(Number(shiftButton.dataset.reportShift || 0));
    return;
  }

  reportWeekStart = startOfWeek(new Date());
  renderReport();
}

function handleReportDateChange() {
  const selected = parseDateInputValue(els.reportDate.value);
  if (!selected) return;
  reportWeekStart = startOfWeek(selected);
  renderReport();
}

function shiftReportWeek(direction) {
  reportWeekStart = startOfWeek(addDays(reportWeekStart, direction * 7));
  renderReport();
}

function nearestReportWeek(fromWeekStart, direction) {
  for (let step = 1; step <= 26; step += 1) {
    const candidate = addDays(fromWeekStart, direction * 7 * step);
    if (weekHasReportData(candidate)) return candidate;
  }
  return null;
}

function latestReportWeekWithData() {
  const dates = [
    ...state.naps.map((nap) => new Date(nap.start)),
    ...state.nights.map((night) => new Date(night.end || night.start)),
    ...state.feedings.map((feeding) => new Date(feeding.at)),
    ...state.diapers.map((diaper) => new Date(diaper.at))
  ]
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b - a);
  return dates[0] ? startOfWeek(dates[0]) : null;
}

function weekHasReportData(weekStart) {
  return reportWeekDays(weekStart).some((day) => (
    day.napCount || day.daySleep || day.nightSleep || day.feedingCount || day.diaperCount
  ));
}

function renderSleepReportChart(days) {
  if (!els.reportCharts) return;
  els.reportCharts.innerHTML = `
    ${reportSimpleSleepChart(days)}
    ${reportSimpleNapChart(days)}
    ${reportSimpleDiaperChart(days)}
  `;
}

function reportSimpleChart(title, description, days, maxValue, valueFor, detailFor, segmentsFor, formatValue = formatDuration) {
  return `<section class="report-simple-chart" aria-label="${title}">
    <h3>${title}</h3><p>${description}</p>
    <div class="report-simple-rows">${days.map((day) => {
      const value = Math.max(0, Number(valueFor(day)) || 0);
      const segments = segmentsFor(day);
      const width = (amount) => `${Math.max(0, Math.min(100, amount / maxValue * 100)).toFixed(1)}%`;
      return `<div class="report-simple-row">
        <span class="report-simple-day">${day.label}<small>${day.key.slice(8, 10)}/${day.key.slice(5, 7)}</small></span>
        <div class="report-simple-middle"><div class="report-simple-track" aria-hidden="true">${segments.map((segment) =>
          `<span class="${segment.className}" style="width:${width(segment.value)}"></span>`).join("")}</div>
          <small>${detailFor(day)}</small></div>
        <strong>${value ? formatValue(value) : "—"}</strong>
      </div>`;
    }).join("")}</div></section>`;
}

function reportSimpleSleepChart(days) {
  const max = Math.max(1, ...days.map((day) => day.totalSleep));
  return reportSimpleChart("Sono por dia", "Barra: noite + sonecas. Valor: tempo total dormido.", days, max,
    (day) => day.totalSleep,
    (day) => day.totalSleep ? `Noite ${formatDuration(day.nightSleep)} · Sonecas ${formatDuration(day.daySleep)}` : "Sem registro",
    (day) => [{ className: "report-bar-night", value: day.nightSleep },
      { className: "report-bar-nap", value: day.daySleep }]);
}

function reportSimpleNapChart(days) {
  const max = Math.max(1, ...days.map((day) => day.daySleep));
  return reportSimpleChart("Sonecas", "Duração total das sonecas em cada dia.", days, max,
    (day) => day.daySleep,
    (day) => day.napCount ? `${day.napCount} soneca${day.napCount === 1 ? "" : "s"} registrada${day.napCount === 1 ? "" : "s"}` : "Sem registro",
    (day) => [{ className: "report-bar-nap", value: day.daySleep }]);
}

function reportSimpleDiaperChart(days) {
  const max = Math.max(1, ...days.map((day) => day.diaperCount));
  return reportSimpleChart("Fraldas", "Quantidade de trocas por dia.", days, max,
    (day) => day.diaperCount,
    (day) => day.diaperCount ? `Xixi ${day.peeOnlyCount} · Cocô ${day.poopOnlyCount} · Ambos ${day.bothDiaperCount} · Bomba ${day.poopBombCount}` : "Sem registro",
    (day) => [{ className: "report-bar-diaper", value: day.diaperCount }], String);
}

function napIdentity(nap) {
  return nap.id || `${nap.start}|${nap.end}|${nap.duration}|${nap.mood || ""}`;
}

function stableNapId(nap) {
  return `legacy-${Math.abs(hashString(napIdentity(nap)))}`;
}

function newNapId(startedAt = new Date()) {
  const time = Number.isNaN(new Date(startedAt).getTime()) ? Date.now() : new Date(startedAt).getTime();
  return `${time}-${Math.random().toString(36).slice(2, 8)}`;
}

function newNightId(startedAt = new Date()) {
  const time = Number.isNaN(new Date(startedAt).getTime()) ? Date.now() : new Date(startedAt).getTime();
  return `night-${time}-${Math.random().toString(36).slice(2, 8)}`;
}

function newRoutineId(startedAt = new Date()) {
  const time = Number.isNaN(new Date(startedAt).getTime()) ? Date.now() : new Date(startedAt).getTime();
  return `routine-${time}-${Math.random().toString(36).slice(2, 8)}`;
}

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) - hash) + value.charCodeAt(index);
    hash |= 0;
  }
  return hash;
}

async function syncNapToSheet(nap) {
  if (!SHEETS_WEB_APP_URL || !nap) return;
  return syncNapsToSheet([nap], "Registro salvo no aparelho. Enviando para o Google Sheets...");
}

async function syncNightToSheet(night) {
  if (!SHEETS_WEB_APP_URL || !night) return;
  return syncNapsToSheet([night], "Sono noturno salvo no aparelho. Enviando para o Google Sheets...");
}

async function syncPendingNapsToSheet() {
  const pending = [...state.naps, ...state.nights].filter((record) => !record.synced);
  if (!pending.length) return;
  const edits = pending.filter((record) => record.needsUpsert);
  const additions = pending.filter((record) => !record.needsUpsert);
  if (edits.length) await syncNapsToSheet(edits, "Atualizando sonecas corrigidas no Google Sheets...");
  if (additions.length) await syncNapsToSheet(additions, "Sincronizando registros pendentes com o Google Sheets...");
}

function activeSessionPayload() {
  if (state.activeNapStart) {
    const startedAt = new Date(state.activeNapStart);
    if (!state.activeNapResumeId) state.activeNapResumeId = newNapId(startedAt);
    const napGoalDuration = activeNapGoalMinutes();
    return {
      id: state.activeNapResumeId,
      type: "nap",
      start: toLocalDateTimeValue(startedAt),
      babyName: state.babyName || "",
      babyAge: currentBabyAgeMonths(),
      napAwakeMinutes: activeNapAwakeMinutes(),
      napGoalDuration,
      awakenings: [{ napGoalDuration }]
    };
  }

  if (state.activeNightStart) {
    const startedAt = new Date(state.activeNightStart);
    if (!state.activeNightId) state.activeNightId = newNightId(startedAt);
    const awakeStartedAt = state.activeNightAwakeStart ? new Date(state.activeNightAwakeStart) : null;
    return {
      id: state.activeNightId,
      type: "night",
      start: toLocalDateTimeValue(startedAt),
      babyName: state.babyName || "",
      babyAge: currentBabyAgeMonths(),
      nightAwakeStart: awakeStartedAt ? toLocalDateTimeValue(awakeStartedAt) : "",
      awakenings: activeSessionAwakeningsPayload()
    };
  }

  if (nightRoutineIsActive()) {
    const startedAt = new Date(state.nightRoutineStartedAt);
    if (!state.nightRoutineId) state.nightRoutineId = newRoutineId(startedAt);
    return {
      id: state.nightRoutineId,
      type: "routine",
      start: toLocalDateTimeValue(startedAt),
      babyName: state.babyName || "",
      babyAge: currentBabyAgeMonths()
    };
  }

  return null;
}

function activeSessionAwakeningsPayload() {
  return normalizeAwakenings(state.activeNightAwakenings || []).map((item) => ({
    start: toLocalDateTimeValue(new Date(item.start)),
    end: toLocalDateTimeValue(new Date(item.end))
  }));
}

function mergeAwakenings(...groups) {
  const byRange = new Map();
  groups.flat().forEach((item) => {
    const normalized = normalizeAwakenings([item])[0];
    if (!normalized) return;
    byRange.set(`${normalized.start}|${normalized.end}`, normalized);
  });
  return Array.from(byRange.values()).sort((a, b) => new Date(a.start) - new Date(b.start));
}

function shouldKeepPendingLocalActiveSession(remoteSession, remoteType = "") {
  if (!pendingLocalActiveSession || !pendingLocalActiveSession.id) return false;
  if (Date.now() - pendingLocalActiveSession.writtenAt > ACTIVE_SESSION_LOCAL_WRITE_GRACE_MS) {
    pendingLocalActiveSession = null;
    return false;
  }
  if (String(remoteSession?.id || "") !== String(pendingLocalActiveSession.id)) {
    return pendingLocalSessionMatchesCurrentState();
  }

  const localSignature = activeSessionSignature(pendingLocalActiveSession);
  const remoteSignature = activeSessionSignature({
    id: remoteSession.id,
    type: remoteType || remoteSession.type,
    start: remoteSession.start,
    nightAwakeStart: remoteSession.nightAwakeStart || "",
    awakenings: remoteSession.awakenings || [],
    napAwakeMinutes: remoteSession.napAwakeMinutes,
    napGoalDuration: activeSessionNapGoalDuration(remoteSession)
  });

  return localSignature !== remoteSignature;
}

function pendingLocalSessionMatchesCurrentState() {
  if (!pendingLocalActiveSession?.id) return false;
  if (pendingLocalActiveSession.type === "nap") {
    return Boolean(state.activeNapStart)
      && String(state.activeNapResumeId || "") === String(pendingLocalActiveSession.id);
  }
  if (pendingLocalActiveSession.type === "night") {
    return Boolean(state.activeNightStart)
      && String(state.activeNightId || "") === String(pendingLocalActiveSession.id);
  }
  if (pendingLocalActiveSession.type === "routine") {
    return nightRoutineIsActive()
      && String(state.nightRoutineId || "") === String(pendingLocalActiveSession.id);
  }
  return false;
}

function activeSessionSignature(session) {
  const type = session?.type === "night" ? "night" : session?.type === "routine" ? "routine" : "nap";
  const startedAt = activeSessionStartDate(session);
  const start = Number.isNaN(startedAt.getTime()) ? String(session?.start || "") : toLocalDateTimeValue(startedAt);
  const awakeStart = session?.nightAwakeStart ? toLocalDateTimeValue(new Date(session.nightAwakeStart)) : "";
  const awakenings = normalizeAwakenings(session?.awakenings || [])
    .map((item) => `${toLocalDateTimeValue(new Date(item.start))}-${toLocalDateTimeValue(new Date(item.end))}`)
    .join("|");
  return [
    String(session?.id || ""),
    type,
    start,
    awakeStart,
    awakenings,
    type === "nap" ? normalizeNapAwakeMinutes(session?.napAwakeMinutes) : 0,
    type === "nap" ? activeSessionNapGoalDuration(session) : 0
  ].join("::");
}

async function syncActiveSessionToSheet(options = {}) {
  const { allowReopen = false } = options;
  if (!SHEETS_WEB_APP_URL) return;
  const session = activeSessionPayload();
  if (!session) return;
  const writeGeneration = activeSessionWriteGeneration;
  lastActiveSessionWriteAt = Date.now();
  pendingLocalActiveSession = { ...session, writtenAt: lastActiveSessionWriteAt };
  saveState();

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "setActiveSession",
        allowReopen,
        ...session
      })
    });
    const result = await response.json();
    activeSessionSheetSupport = Boolean(result.ok && result.activeSessionSupported);
    if (activeSessionSheetSupport) {
      sharedSessionChecked = true;
      sharedSessionCheckFailed = false;
      confirmedSharedSession = result.session ? { ...result.session } : null;
      renderSyncCenter();
    }
    if (result.ok && result.session
      && activeSessionSignature(result.session) === activeSessionSignature(session)) {
      pendingLocalActiveSession = null;
    }
    if (writeGeneration !== activeSessionWriteGeneration || wasRecentlyClosedActiveSession(session.id)) {
      await clearActiveSessionFromSheet(session.id);
      return;
    }
    if ((result.rejectedCompleted || result.rejectedClosed)
      && String(result.id || "") === String(session.id)) {
      rememberClosedActiveSession(session.id);
      if ((state.activeNapStart && String(state.activeNapResumeId || "") === String(session.id))
        || (state.activeNightStart && String(state.activeNightId || "") === String(session.id))
        || (nightRoutineIsActive() && String(state.nightRoutineId || "") === String(session.id))) {
        clearLocalActiveSession("Este timer já foi encerrado e não será reaberto automaticamente.");
      }
    }
  } catch {
    activeSessionSheetSupport = false;
    sharedSessionCheckFailed = true;
    renderSyncCenter();
  }
}

function scheduleActiveSessionWriteRetry(delaysMs = [2500, 6500]) {
  const scheduledGeneration = activeSessionWriteGeneration;
  const scheduledId = state.activeNapStart
    ? state.activeNapResumeId
    : state.activeNightStart
      ? state.activeNightId
      : state.nightRoutineId;
  delaysMs.forEach((delayMs) => {
    window.setTimeout(() => {
      const currentId = state.activeNapStart
        ? state.activeNapResumeId
        : state.activeNightStart
          ? state.activeNightId
          : state.nightRoutineId;
      if (scheduledGeneration === activeSessionWriteGeneration
        && scheduledId
        && String(currentId || "") === String(scheduledId)) {
        syncActiveSessionToSheet();
      }
    }, delayMs);
  });
}

async function clearActiveSessionFromSheet(id = "") {
  if (!SHEETS_WEB_APP_URL) return;
  activeSessionWriteGeneration += 1;
  lastActiveSessionWriteAt = Date.now();
  pendingLocalActiveSession = null;

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "clearActiveSession",
        id
      })
    });
    const result = await response.json();
    activeSessionSheetSupport = Boolean(result.ok && result.activeSessionSupported);
    if (activeSessionSheetSupport && result.cleared !== false) {
      confirmedSharedSession = null;
      sharedSessionChecked = true;
      sharedSessionCheckFailed = false;
      renderSyncCenter();
    }
  } catch {
    activeSessionSheetSupport = false;
    sharedSessionCheckFailed = true;
    renderSyncCenter();
  }
}

function rememberClosedActiveSession(id) {
  if (!id) return;
  recentlyClosedActiveSessions.set(String(id), Date.now());
  pruneClosedActiveSessions();
}

function forgetClosedActiveSession(id) {
  if (!id) return;
  recentlyClosedActiveSessions.delete(String(id));
}

function wasRecentlyClosedActiveSession(id) {
  if (!id) return false;
  pruneClosedActiveSessions();
  return recentlyClosedActiveSessions.has(String(id));
}

function pruneClosedActiveSessions() {
  const now = Date.now();
  recentlyClosedActiveSessions.forEach((closedAt, id) => {
    if (now - closedAt > ACTIVE_SESSION_CLEAR_GRACE_MS) {
      recentlyClosedActiveSessions.delete(id);
    }
  });
}

async function loadActiveSessionFromSheet() {
  if (!SHEETS_WEB_APP_URL) return;
  if (activeSessionPollPromise) return activeSessionPollPromise;
  activeSessionPollPromise = loadActiveSessionFromSheetOnce();
  try {
    return await activeSessionPollPromise;
  } finally {
    activeSessionPollPromise = null;
  }
}

async function loadActiveSessionFromSheetOnce() {
  if (!SHEETS_WEB_APP_URL || activeSessionPollInFlight) return;
  activeSessionPollInFlight = true;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ACTIVE_SESSION_REQUEST_TIMEOUT_MS);

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=getActiveSession&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}&_=${Date.now()}`;
    const response = await fetch(url, {
      cache: "no-store",
      signal: controller.signal
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao carregar timer ativo.");
    if (!result.activeSessionSupported) throw new Error("A implantação da planilha não confirma o timer compartilhado.");
    activeSessionSheetSupport = true;
    sharedSessionChecked = true;
    sharedSessionCheckFailed = false;

    if (result.session) {
      const locallyCompleted = completedSessionRecord(result.session.id);
      const reopensCompletedNight = nightSessionResumesCompletedRecord(result.session, locallyCompleted);
      if (locallyCompleted && !reopensCompletedNight) {
        confirmedSharedSession = null;
        await syncNapsToSheet([locallyCompleted], "Confirmando a soneca concluída no Google Sheets...");
        rememberClosedActiveSession(result.session.id);
        await clearActiveSessionFromSheet(result.session.id);
        return { supported: true, session: null, reconciledCompleted: true };
      }
      if (reopensCompletedNight) forgetClosedActiveSession(result.session.id);
      if (isStaleActiveSession(result.session)) {
        confirmedSharedSession = null;
        clearActiveSessionFromSheet(result.session.id);
        if (state.activeNapResumeId === result.session.id
          || state.activeNightId === result.session.id
          || state.nightRoutineId === result.session.id) {
          clearLocalActiveSession("Timer antigo removido da aba Ativo.");
        }
        return;
      }
      if (wasRecentlyClosedActiveSession(result.session.id)) {
        confirmedSharedSession = null;
        clearActiveSessionFromSheet(result.session.id);
        return;
      }
      if (activeNightConflictsWithCurrentCycle(result.session)) {
        confirmedSharedSession = null;
        rememberClosedActiveSession(result.session.id);
        clearActiveSessionFromSheet(result.session.id);
        return;
      }
      confirmedSharedSession = { ...result.session };
      applyRemoteActiveSession(result.session);
      return { supported: true, session: result.session, applied: true };
    }

    confirmedSharedSession = null;
    if ((state.activeNapStart || state.activeNightStart || nightRoutineIsActive())
      && !shouldKeepPendingLocalActiveSession(null)) {
      const closedSessionId = state.activeNapStart
        ? state.activeNapResumeId
        : state.activeNightStart
          ? state.activeNightId
          : state.nightRoutineId;
      const closedTimerLabel = closedLocalTimerDetail();
      clearLocalActiveSession("Timer encerrado ou removido em outro aparelho.");
      rememberSyncChanges([{
        id: `timer-closed:${closedSessionId || Date.now()}`,
        sessionId: closedSessionId ? String(closedSessionId) : "",
        supersedesId: closedSessionId ? `active:${closedSessionId}` : "",
        type: "timer",
        title: "Timer encerrado em outro aparelho",
        detail: closedTimerLabel,
        receivedAt: new Date().toISOString()
      }]);
      loadNapsFromSheet({ deferRender: true });
    }
    return {
      supported: true,
      session: null,
      clearedCompleted: Boolean(result.clearedCompleted),
      clearedStale: Boolean(result.clearedStale)
    };
  } catch (error) {
    if (activeSessionSheetSupport === null) activeSessionSheetSupport = false;
    sharedSessionCheckFailed = true;
    return { supported: activeSessionSheetSupport === true, session: null, error };
  } finally {
    clearTimeout(timeoutId);
    activeSessionPollInFlight = false;
    renderSyncCenter();
  }
}

async function completeActiveSessionInSheet(nap) {
  if (!SHEETS_WEB_APP_URL || !nap) return { ok: false };
  const record = sheetPayloadForNap(nap);

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "completeActiveSession",
        ...record
      })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao concluir a soneca.");

    const completedId = String(record.id);
    state.naps = state.naps.map((item) => (
      String(item.id || napIdentity(item)) === completedId ? { ...item, synced: true } : item
    ));
    saveState();
    await clearActiveSessionFromSheet(completedId);
    setHint("Soneca concluída e sincronizada com o Google Sheets.");
    return { ok: true };
  } catch (error) {
    const syncResult = await syncNapsToSheet([nap], "Concluindo a soneca no Google Sheets...");
    await clearActiveSessionFromSheet(record.id);
    if (!syncResult?.ok) {
      setHint(`Soneca salva no aparelho; a sincronização será repetida: ${error.message}`);
    }
    return syncResult || { ok: false };
  }
}

function applyRemoteActiveSession(session) {
  const startedAt = activeSessionStartDate(session);
  const startWasCorrected = activeSessionStartWasCorrected(session, startedAt);
  if (!session.id || Number.isNaN(startedAt.getTime())) return;
  if (isStaleActiveSession(session)) {
    clearActiveSessionFromSheet(session.id);
    return;
  }
  if (wasRecentlyClosedActiveSession(session.id)) {
    clearActiveSessionFromSheet(session.id);
    return;
  }
  if (activeNightConflictsWithCurrentCycle(session)) {
    rememberClosedActiveSession(session.id);
    clearActiveSessionFromSheet(session.id);
    return;
  }

  const type = session.type === "night" ? "night" : session.type === "routine" ? "routine" : "nap";
  if (shouldKeepPendingLocalActiveSession(session, type)) {
    syncActiveSessionToSheet();
    return;
  }
  if (type === "night" && nightSessionResumesCurrentCycle(session)) {
    state.nights = state.nights.filter((night) => String(night.id || napIdentity(night)) !== String(session.id));
    const previousNight = state.nights
      .filter((night) => new Date(night.end) <= startedAt)
      .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
    state.cycleStartAt = previousNight?.end || null;
  }
  const sameNap = type === "nap" && state.activeNapStart && state.activeNapResumeId === session.id;
  const sameNight = type === "night" && state.activeNightStart && state.activeNightId === session.id;
  const sameRoutine = type === "routine" && nightRoutineIsActive() && state.nightRoutineId === session.id;
  if (!sameNap && !sameNight && !sameRoutine) {
    const labels = { nap: "Soneca ativa", night: "Sono noturno ativo", routine: "Rotina noturna ativa" };
    rememberSyncChanges([{
      id: `active:${session.id}`,
      sessionId: String(session.id),
      type: "timer",
      title: labels[type],
      detail: `Iniciado em outro aparelho às ${timeLabel(startedAt)}`,
      receivedAt: new Date().toISOString()
    }]);
  }
  if (sameRoutine) return;
  if (sameNap) {
    const remoteAwakeMinutes = normalizeNapAwakeMinutes(session.napAwakeMinutes);
    const remoteGoalDuration = activeSessionNapGoalDuration(session) || state.activeNapGoalDuration;
    const napMetadataChanged = state.activeNapStart !== startedAt.toISOString()
      || state.activeNapAwakeMinutes !== remoteAwakeMinutes
      || state.activeNapGoalDuration !== remoteGoalDuration;
    if (napMetadataChanged) {
      state.activeNapStart = startedAt.toISOString();
      state.activeNapAwakeMinutes = remoteAwakeMinutes;
      state.activeNapGoalDuration = remoteGoalDuration;
      saveState();
      scheduleActiveNapNotifications();
      render();
    }
    return;
  }

  if (type === "routine") {
    state.nightRoutineStartedAt = startedAt.toISOString();
    state.nightRoutineId = String(session.id);
    state.activeNapStart = null;
    state.activeNapResumeId = null;
    state.activeNapAwakeMinutes = 0;
    state.activeNapGoalDuration = 0;
    state.activeNightStart = null;
    state.activeNightId = null;
    state.activeNightAwakeStart = null;
    state.activeNightAwakenings = [];
    clearNotificationTimers();
    scheduleUpcomingNotifications();
  } else if (type === "nap") {
    state.nightRoutineStartedAt = null;
    state.nightRoutineId = null;
    state.naps = state.naps.filter((nap) => String(nap.id || napIdentity(nap)) !== String(session.id));
    state.activeNapStart = startedAt.toISOString();
    state.activeNapResumeId = String(session.id);
    state.activeNapAwakeMinutes = normalizeNapAwakeMinutes(session.napAwakeMinutes);
    state.activeNapGoalDuration = activeSessionNapGoalDuration(session);
    if (!state.activeNapGoalDuration) state.activeNapGoalDuration = activeNapGoalMinutes();
    state.activeNightStart = null;
    state.activeNightId = null;
    state.activeNightAwakeStart = null;
    state.activeNightAwakenings = [];
    clearNotificationTimers();
    scheduleActiveNapNotifications();
  } else {
    state.nightRoutineStartedAt = null;
    state.nightRoutineId = null;
    const remoteAwakeStart = session.nightAwakeStart ? new Date(session.nightAwakeStart) : null;
    if (sameNight) {
      const previousNightScheduleState = `${state.activeNightAwakeStart || ""}:${totalAwakeMinutes(state.activeNightAwakenings || [])}`;
      state.activeNightAwakenings = mergeAwakenings(state.activeNightAwakenings || [], session.awakenings || []);
      const validRemoteAwakeStart = validNightAwakeStart(remoteAwakeStart, state.activeNightAwakenings);
      state.activeNightAwakeStart = validRemoteAwakeStart ? validRemoteAwakeStart.toISOString() : null;
      saveState();
      const currentNightScheduleState = `${state.activeNightAwakeStart || ""}:${totalAwakeMinutes(state.activeNightAwakenings || [])}`;
      if (currentNightScheduleState !== previousNightScheduleState) scheduleActiveNightNotifications();
      if (startWasCorrected) syncActiveSessionToSheet();
      render();
      return;
    }
    state.activeNightStart = startedAt.toISOString();
    state.activeNightId = String(session.id);
    state.activeNightAwakenings = normalizeAwakenings(session.awakenings || []);
    const validRemoteAwakeStart = validNightAwakeStart(remoteAwakeStart, state.activeNightAwakenings);
    state.activeNightAwakeStart = validRemoteAwakeStart ? validRemoteAwakeStart.toISOString() : null;
    if (!sameNight) {
      state.activeNapStart = null;
      state.activeNapResumeId = null;
      state.activeNapAwakeMinutes = 0;
      state.activeNapGoalDuration = 0;
      clearNotificationTimers();
      syncRemoteNotificationScheduleAbsolute([]);
    }
  }

  if (session.babyName && !state.babyName) state.babyName = session.babyName;
  saveState();
  if (type === "night") scheduleActiveNightNotifications();
  if (startWasCorrected) syncActiveSessionToSheet();
  hydrateForm();
  render();
}

function isStaleActiveSession(session) {
  const startedAt = activeSessionStartDate(session);
  if (Number.isNaN(startedAt.getTime())) return true;
  const age = Date.now() - startedAt.getTime();
  if (session.type === "night") return age > ACTIVE_NIGHT_MAX_AGE_MS;
  if (session.type === "routine") return age > ACTIVE_ROUTINE_MAX_AGE_MS;
  return age > ACTIVE_NAP_MAX_AGE_MS;
}

function activeNightConflictsWithCurrentCycle(session) {
  if (session?.type !== "night") return false;
  const startedAt = activeSessionStartDate(session);
  const cycleStart = new Date(state.cycleStartAt || "");
  return !Number.isNaN(startedAt.getTime())
    && !Number.isNaN(cycleStart.getTime())
    && cycleStart <= new Date()
    && cycleStart > startedAt
    && !nightSessionResumesCurrentCycle(session);
}

function nightSessionResumesCurrentCycle(session) {
  if (session?.type !== "night") return false;
  const startedAt = activeSessionStartDate(session);
  const cycleStart = new Date(state.cycleStartAt || "");
  if (Number.isNaN(startedAt.getTime()) || Number.isNaN(cycleStart.getTime()) || cycleStart <= startedAt) return false;
  return normalizeAwakenings(session.awakenings || []).some((awake) => {
    const awakeStart = new Date(awake.start);
    const awakeEnd = new Date(awake.end);
    return Math.abs(awakeStart - cycleStart) <= 2 * 60000
      && awakeEnd > cycleStart
      && awakeEnd <= new Date();
  });
}

function nightSessionResumesCompletedRecord(session, record) {
  if (session?.type !== "night" || record?.type !== "night") return false;
  const sessionStart = activeSessionStartDate(session);
  const recordedStart = new Date(record.start);
  const recordedEnd = new Date(record.end);
  if (Number.isNaN(sessionStart.getTime()) || Number.isNaN(recordedStart.getTime()) || Number.isNaN(recordedEnd.getTime())) return false;
  if (Math.abs(sessionStart - recordedStart) > 2 * 60000) return false;
  return normalizeAwakenings(session.awakenings || []).some((awake) => {
    const awakeStart = new Date(awake.start);
    const awakeEnd = new Date(awake.end);
    return Math.abs(awakeStart - recordedEnd) <= 2 * 60000 && awakeEnd > recordedEnd;
  });
}

function activeSessionStartDate(session) {
  const parsedStart = new Date(session?.start || "");
  const idStart = activeSessionStartDateFromId(session?.id);
  if (Number.isNaN(parsedStart.getTime())) return idStart;
  if (!Number.isNaN(idStart.getTime()) && Math.abs(parsedStart - idStart) > 60 * 60000) {
    return idStart;
  }
  return parsedStart;
}

function activeSessionStartDateFromId(id) {
  const match = String(id || "").match(/^(?:(?:night|routine)-)?(\d{12,})-/);
  if (!match) return new Date("");
  const date = new Date(Number(match[1]));
  return Number.isNaN(date.getTime()) ? new Date("") : date;
}

function activeSessionStartWasCorrected(session, resolvedStart) {
  const parsedStart = new Date(session?.start || "");
  return !Number.isNaN(parsedStart.getTime())
    && !Number.isNaN(resolvedStart.getTime())
    && Math.abs(parsedStart - resolvedStart) > 60 * 60000;
}

function completedSessionExists(id) {
  return Boolean(completedSessionRecord(id));
}

function completedSessionRecord(id) {
  if (!id) return null;
  const key = String(id);
  return state.naps.find((nap) => String(nap.id || napIdentity(nap)) === key)
    || state.nights.find((night) => String(night.id || napIdentity(night)) === key)
    || null;
}

function clearLocalActiveSession(message = "") {
  state.activeNapStart = null;
  state.activeNapResumeId = null;
  state.activeNapAwakeMinutes = 0;
  state.activeNapGoalDuration = 0;
  state.activeNightStart = null;
  state.activeNightId = null;
  state.activeNightAwakeStart = null;
  state.activeNightAwakenings = [];
  state.nightRoutineStartedAt = null;
  state.nightRoutineId = null;
  clearNotificationTimers();
  saveState();
  scheduleUpcomingNotifications();
  if (message) setHint(message);
  render();
}

async function loadFromSheet() {
  const sleepBefore = JSON.stringify([state.naps, state.nights, state.sleepDiary, state.sleepSignals]);
  const [sleepLoad, feedingLoad, mealLoad, diaryLoad, diaperLoad, tummyLoad, pumpingLoad, signalLoad, medicationLoad] = await Promise.allSettled([
    loadNapsFromSheet({ deferRender: true }),
    loadFeedingsFromSheet({ deferRender: true }),
    loadMealsFromSheet({ deferRender: true }),
    loadSleepDiaryFromSheet({ deferRender: true }),
    loadDiapersFromSheet({ deferRender: true }),
    loadTummyTimesFromSheet({ deferRender: true }),
    loadPumpingsFromSheet({ deferRender: true }),
    loadSleepSignalsFromSheet({ deferRender: true }),
    loadMedicationsFromSheet()
  ]);
  await Promise.all([loadWeeklyIngredientsFromSheet(), loadMealRulesFromSheet()]);

  const loadedSleep = sleepLoad.status === "fulfilled" ? sleepLoad.value : null;
  const loadedFeedings = feedingLoad.status === "fulfilled" ? feedingLoad.value : null;
  const loadedMeals = mealLoad.status === "fulfilled" ? mealLoad.value : null;
  const loadedDiary = diaryLoad.status === "fulfilled" ? diaryLoad.value : null;
  const loadedDiapers = diaperLoad.status === "fulfilled" ? diaperLoad.value : null;
  const loadedTummyTimes = tummyLoad.status === "fulfilled" ? tummyLoad.value : null;
  const loadedPumpings = pumpingLoad.status === "fulfilled" ? pumpingLoad.value : null;
  const loadedSignals = signalLoad.status === "fulfilled" ? signalLoad.value : null;
  const loadedMedications = medicationLoad.status === "fulfilled" ? medicationLoad.value : null;
  const loadedCount = (loadedSleep?.count || 0) + (loadedFeedings?.count || 0) + (loadedMeals?.count || 0) + (loadedDiary?.count || 0) + (loadedDiapers?.count || 0) + (loadedTummyTimes?.count || 0) + (loadedPumpings?.count || 0) + (loadedSignals?.count || 0) + (loadedMedications?.count || 0);
  const errors = [loadedSleep, loadedFeedings, loadedMeals, loadedDiary, loadedDiapers, loadedTummyTimes, loadedPumpings, loadedSignals, loadedMedications]
    .filter((result) => result && result.error)
    .map((result) => result.error);

  if (loadedCount || loadedSleep?.changed || loadedFeedings?.changed || loadedMeals?.changed || loadedDiary?.changed || loadedDiapers?.changed || loadedTummyTimes?.changed || loadedPumpings?.changed || loadedSignals?.changed || loadedMedications?.changed) {
    clearLocalActiveSessionIfCompleted();
    saveState();
    render();
    if (sleepBefore !== JSON.stringify([state.naps, state.nights, state.sleepDiary, state.sleepSignals]) || loadedMedications?.changed) {
      scheduleCurrentNotifications();
    }
  }

  if (errors.length) {
    setHint(errors.join(" "));
  } else if (loadedCount) {
    setHint(`Google Sheets carregado: ${loadedCount} registro(s) encontrados.`);
  }

  return { loadedCount, errors, sleepError: loadedSleep?.error || null };
}

function clearLocalActiveSessionIfCompleted() {
  const activeId = state.activeNapStart
    ? state.activeNapResumeId
    : state.activeNightStart
      ? state.activeNightId
      : "";
  if (!activeId || !completedSessionExists(activeId)) return false;
  clearLocalActiveSession("Timer encerrado em outro aparelho.");
  return true;
}

async function syncFromSheetThenPending() {
  await loadFromSheet();
  await syncPendingAfterInitialLoad();
}

async function syncSheetDataManually() {
  if (manualSheetSyncInFlight || isInitialLoading) return;

  manualSheetSyncInFlight = true;
  const beforeRecords = sharedRecordSnapshot();
  syncMeta.lastAttemptAt = new Date().toISOString();
  syncMeta.status = "syncing";
  syncMeta.message = "Buscando os dados mais recentes da planilha...";
  saveSyncMeta();
  renderSyncCenter();
  els.syncSheetData.disabled = true;
  els.syncSheetData.classList.add("is-syncing");
  if (els.syncNowButton) {
    els.syncNowButton.disabled = true;
    els.syncNowButton.classList.add("is-syncing");
    els.syncNowButton.querySelector("span").textContent = "Sincronizando...";
  }
  showActionLoading("Sincronizando dados", "Buscando os registros mais recentes da planilha...");

  try {
    const [sheetResult, activeResult] = await Promise.all([loadFromSheet(), loadActiveSessionFromSheet()]);
    const pendingFinished = await withTimeout(syncPendingAfterInitialLoad(), 8000);
    clearLocalActiveSessionIfCompleted();
    saveState();
    render();
    const received = receivedSyncChanges(beforeRecords);
    if (received.length) rememberSyncChanges(received);

    if (sheetResult.sleepError) {
      setHint("Não consegui confirmar o sono noturno na planilha. Vou tentar novamente automaticamente.");
      markSyncWarning("Sono noturno não confirmado; tentando novamente.");
    } else if (activeResult?.error) {
      setHint("Sincronização parcial: os registros chegaram, mas não consegui consultar o timer ativo.");
      markSyncWarning("Registros conferidos, mas o timer compartilhado não respondeu.");
    } else if (sheetResult.errors.length) {
      setHint(`Sincronização parcial. ${sheetResult.errors.join(" ")}`);
      markSyncWarning("Alguns tipos de registro não puderam ser conferidos.");
    } else if (!pendingFinished && pendingSyncCount()) {
      setHint("Registros recebidos. O envio dos pendentes continua em segundo plano.");
      markSyncWarning("Registros recebidos; o envio dos pendentes continua em segundo plano.");
    } else if (activeResult?.session) {
      const sessionLabel = activeResult.session.type === "night" ? "sono noturno" : activeResult.session.type === "routine" ? "rotina noturna" : "soneca";
      setHint(`Sincronização concluída: ${sessionLabel} em andamento carregado de outro aparelho.`);
      markSyncSuccess(`${sessionLabel[0].toUpperCase()}${sessionLabel.slice(1)} em andamento conferido.`);
    } else {
      setHint(`Sincronização concluída: ${sheetResult.loadedCount} registro(s) conferido(s).`);
      markSyncSuccess(received.length
        ? `${received.length} alteração(ões) nova(s) recebida(s).`
        : `${sheetResult.loadedCount} registro(s) conferido(s); nenhuma mudança nova.`);
    }
  } catch (error) {
    console.error("Erro ao sincronizar dados manualmente:", error);
    setHint("Não foi possível sincronizar agora. Confira a internet e tente novamente.");
    markSyncError("Não foi possível acessar a planilha. Confira a internet e tente novamente.");
  } finally {
    hideActionLoading();
    els.syncSheetData.classList.remove("is-syncing");
    els.syncSheetData.disabled = false;
    if (els.syncNowButton) {
      els.syncNowButton.disabled = false;
      els.syncNowButton.classList.remove("is-syncing");
      els.syncNowButton.querySelector("span").textContent = "Sincronizar agora";
    }
    manualSheetSyncInFlight = false;
    renderSyncCenter();
  }
}

function syncPendingAfterInitialLoad() {
  if (pendingRecordsSyncPromise) return pendingRecordsSyncPromise;
  pendingRecordsSyncPromise = Promise.allSettled([
    syncPendingNapsToSheet(),
    syncPendingFeedingsToSheet(),
    syncPendingMealsToSheet(),
    syncPendingSleepDiaryToSheet(),
    syncPendingSleepSignalsToSheet(),
    syncPendingDiapersToSheet(),
    syncPendingTummyTimesToSheet(),
    syncPendingPumpingsToSheet(),
    syncPendingPumpingUsesToSheet(),
    syncPendingPumpingMergesToSheet(),
    syncPendingPumpingDiscardsToSheet(),
    syncPumpingPlanToSheet(),
    syncWeeklyIngredientsToSheet(),
    syncMealRulesToSheet(),
    syncPendingMedicationsToSheet()
  ]).finally(() => { pendingRecordsSyncPromise = null; });
  return pendingRecordsSyncPromise;
}

function loadNapsFromSheet(options = {}) {
  if (sleepRecordsReadPromise) return sleepRecordsReadPromise;
  sleepRecordsReadPromise = loadNapsFromSheetOnce(options).finally(() => { sleepRecordsReadPromise = null; });
  return sleepRecordsReadPromise;
}

async function loadNapsFromSheetOnce(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=list&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url, 20000);
    if (!result.ok) throw new Error(result.error || "Falha ao carregar planilha.");

    const remoteNaps = (result.records || [])
      .filter((record) => record.type !== "night")
      .map(sheetRecordToNap)
      .filter(Boolean);
    const remoteNights = (result.records || [])
      .filter((record) => record.type === "night")
      .map(sheetRecordToNight)
      .filter(Boolean);

    const previousSleep = JSON.stringify([state.naps, state.nights]);

    mergeNaps(remoteNaps);
    mergeNights(remoteNights);
    const completedLocalTimer = clearLocalActiveSessionIfCompleted();
    const changed = completedLocalTimer || previousSleep !== JSON.stringify([state.naps, state.nights]);
    if (changed || !deferRender) {
      saveState();
      render();
      if (!deferRender) setHint(`Google Sheets carregado: ${remoteNaps.length + remoteNights.length} registro(s) encontrados.`);
    }
    return { count: remoteNaps.length + remoteNights.length, changed };
  } catch (error) {
    const message = `Não consegui carregar o Google Sheets: ${error.message}`;
    if (!deferRender) setHint(message);
    return { count: 0, changed: false, error: message };
  }
}

function sheetRecordToNap(record) {
  if (!record.id || !record.start || !record.end) return null;
  const startedAt = new Date(record.start);
  const endedAt = new Date(record.end);
  if (Number.isNaN(startedAt.getTime()) || Number.isNaN(endedAt.getTime())) return null;
  const duration = safeDuration({ ...record, start: startedAt.toISOString(), end: endedAt.toISOString() });
  const goalMatch = String(record.note || "").match(/Meta da soneca:\s*(?:(\d+)h(\d{2})?|(\d+)min)/);
  const goalDuration = goalMatch ? (goalMatch[3] ? Number(goalMatch[3])
    : Number(goalMatch[1]) * 60 + Number(goalMatch[2] || 0)) : 0;
  return {
    id: String(record.id),
    type: "nap",
    babyName: record.babyName || "",
    babyAge: Number(record.babyAge || 0),
    dayStart: normalizeTimeField(record.dayStart),
    bedtime: normalizeTimeField(record.bedtime),
    lastWake: normalizeTimeField(record.lastWake),
    start: startedAt.toISOString(),
    end: endedAt.toISOString(),
    duration,
    goalDuration,
    goalPercent: goalDuration ? napGoalPercent(duration, goalDuration) : 0,
    mood: moodKeyFromLabel(record.mood),
    synced: true
  };
}

function sheetRecordToNight(record) {
  if (!record.id || !record.start || !record.end) return null;
  const startedAt = new Date(record.start);
  const endedAt = new Date(record.end);
  if (Number.isNaN(startedAt.getTime()) || Number.isNaN(endedAt.getTime())) return null;
  const awakeDuration = Number(record.awakeDuration || awakeDurationFromNightNote(record.note));
  return {
    id: String(record.id),
    type: "night",
    babyName: record.babyName || "",
    babyAge: Number(record.babyAge || 0),
    dayStart: normalizeTimeField(record.dayStart) || minutesToTime(dateToDayMinutes(endedAt)),
    bedtime: normalizeTimeField(record.bedtime) || minutesToTime(dateToDayMinutes(startedAt)),
    lastWake: normalizeTimeField(record.lastWake) || minutesToTime(dateToDayMinutes(endedAt)),
    start: startedAt.toISOString(),
    end: endedAt.toISOString(),
    awakeDuration,
    duration: nightDuration({
      ...record,
      start: startedAt.toISOString(),
      end: endedAt.toISOString(),
      awakeDuration
    }),
    mood: "",
    synced: true
  };
}

async function loadFeedingsFromSheet(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listFeedings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok) throw new Error(result.error || "Falha ao carregar mamadas.");
    if (!Array.isArray(result.records)) {
      feedingSheetSupport = false;
      return { count: 0, changed: false };
    }
    feedingSheetSupport = true;

    const remoteFeedings = (result.records || [])
      .map(sheetRecordToFeeding)
      .filter(Boolean);

    const previousSignature = feedingCollectionSignature(state.feedings);

    mergeFeedings(remoteFeedings);
    const changed = previousSignature !== feedingCollectionSignature(state.feedings);
    if (!deferRender) {
      saveState();
      render();
      setHint(`Google Sheets carregado: ${remoteFeedings.length} mamada(s) encontrada(s).`);
    }
    return { count: remoteFeedings.length, changed };
  } catch (error) {
    const message = `Nao consegui carregar as mamadas do Google Sheets: ${error.message}`;
    if (!deferRender) setHint(message);
    return { count: 0, changed: false, error: message };
  }
}

function sheetRecordToFeeding(record) {
  if (!record.id || !record.at) return null;
  const fedAt = new Date(record.at);
  if (Number.isNaN(fedAt.getTime())) return null;
  return {
    id: String(record.id),
    babyName: record.babyName || "",
    babyAge: Number(record.babyAge || 0),
    at: fedAt.toISOString(),
    type: record.type || "breast",
    side: record.side || "",
    pumpOtherSide: feedingPumpOtherSideValue(record.pumpOtherSide),
    note: record.note || "",
    dayStart: normalizeTimeField(record.dayStart),
    synced: true
  };
}

async function loadMealsFromSheet(options = {}) {
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };
  try {
    const result = await fetchSheetJson(`${SHEETS_WEB_APP_URL}?action=listMeals&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`);
    if (!result.ok || !Array.isArray(result.records)) {
      mealSheetSupport = false;
      return { count: 0, changed: false };
    }
    mealSheetSupport = true;
    const previous = mealCollectionSignature(state.meals);
    mergeMeals(result.records.map(sheetRecordToMeal).filter(Boolean));
    const changed = previous !== mealCollectionSignature(state.meals);
    if (!options.deferRender) {
      saveState();
      render();
    }
    return { count: result.records.length, changed };
  } catch (error) {
    return { count: 0, changed: false, error: `Não consegui carregar a alimentação: ${error.message}` };
  }
}

function sheetRecordToMeal(record) {
  const at = new Date(record.at || "");
  if (!record.id || Number.isNaN(at.getTime())) return null;
  return {
    id: String(record.id),
    babyName: record.babyName || "",
    at: at.toISOString(),
    food: String(record.food || "").trim(),
    water: record.water === true || String(record.water || "").toLowerCase() === "sim",
    mealType: record.mealType || "",
    synced: true
  };
}

async function loadDiapersFromSheet(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listDiapers&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok) throw new Error(result.error || "Falha ao carregar fraldas.");
    if (!Array.isArray(result.records)) {
      diaperSheetSupport = false;
      return { count: 0, changed: false };
    }
    diaperSheetSupport = true;

    const remoteDiapers = (result.records || [])
      .map(sheetRecordToDiaper)
      .filter(Boolean);

    const hadLocalSynced = state.diapers.some((diaper) => diaper.synced);
    mergeDiapers(remoteDiapers);
    if (!deferRender) {
      saveState();
      render();
      setHint(`Google Sheets carregado: ${remoteDiapers.length} troca(s) encontrada(s).`);
    }
    return { count: remoteDiapers.length, changed: hadLocalSynced || Boolean(remoteDiapers.length) };
  } catch (error) {
    const message = `Nao consegui carregar as fraldas do Google Sheets: ${error.message}`;
    if (!deferRender) setHint(message);
    return { count: 0, changed: false, error: message };
  }
}

function sheetRecordToDiaper(record) {
  if (!record.id || !record.at) return null;
  const changedAt = new Date(record.at);
  if (Number.isNaN(changedAt.getTime())) return null;
  return {
    id: String(record.id),
    babyName: record.babyName || "",
    babyAge: Number(record.babyAge || 0),
    at: changedAt.toISOString(),
    type: diaperTypeKey(record.type),
    dayStart: normalizeTimeField(record.dayStart),
    synced: true
  };
}

async function loadTummyTimesFromSheet(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listTummyTimes&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok) throw new Error(result.error || "Falha ao carregar tummy time.");
    if (!Array.isArray(result.records)) {
      tummyTimeSheetSupport = false;
      return { count: 0, changed: false };
    }
    tummyTimeSheetSupport = true;

    const remoteTummyTimes = (result.records || [])
      .map(sheetRecordToTummyTime)
      .filter(Boolean);

    const hadLocalSynced = state.tummyTimes.some((item) => item.synced);
    mergeTummyTimes(remoteTummyTimes);
    if (!deferRender) {
      saveState();
      render();
      setHint(`Google Sheets carregado: ${remoteTummyTimes.length} tummy time encontrado(s).`);
    }
    return { count: remoteTummyTimes.length, changed: hadLocalSynced || Boolean(remoteTummyTimes.length) };
  } catch (error) {
    const message = `Nao consegui carregar os tummy times do Google Sheets: ${error.message}`;
    if (!deferRender) setHint(message);
    return { count: 0, changed: false, error: message };
  }
}

function sheetRecordToTummyTime(record) {
  if (!record.id || !record.at) return null;
  const startedAt = new Date(record.at);
  if (Number.isNaN(startedAt.getTime())) return null;
  return {
    id: String(record.id),
    babyName: record.babyName || "",
    babyAge: Number(record.babyAge || 0),
    at: startedAt.toISOString(),
    duration: clamp(Math.round(Number(record.duration) || 0), 1, 120),
    dayStart: normalizeTimeField(record.dayStart),
    synced: true
  };
}

async function loadSleepDiaryFromSheet(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };

  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listSleepDiary&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok) throw new Error(result.error || "Falha ao carregar diário do sono.");
    if (!Array.isArray(result.records)) {
      sleepDiarySheetSupport = false;
      return { count: 0, changed: false };
    }
    sleepDiarySheetSupport = true;

    const remoteEntries = (result.records || [])
      .map(sheetRecordToSleepDiary)
      .filter(Boolean);

    const hadLocalUnsynced = Object.values(state.sleepDiary || {}).some((entry) => entry && entry.synced === false);
    mergeSleepDiary(remoteEntries);
    if (!deferRender) {
      saveState();
      render();
      setHint(`Google Sheets carregado: ${remoteEntries.length} entrada(s) do diário encontrada(s).`);
    }
    return { count: remoteEntries.length, changed: hadLocalUnsynced || Boolean(remoteEntries.length) };
  } catch (error) {
    const message = `Nao consegui carregar o diario do sono do Google Sheets: ${error.message}`;
    if (!deferRender) setHint(message);
    return { count: 0, changed: false, error: message };
  }
}

async function loadSleepSignalsFromSheet(options = {}) {
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };
  try {
    const result = await fetchSheetJson(`${SHEETS_WEB_APP_URL}?action=listSleepSignals&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`);
    if (!result.ok || !Array.isArray(result.records)) {
      sleepSignalsSheetSupport = false;
      return { count: 0, changed: false };
    }
    sleepSignalsSheetSupport = true;
    const previous = state.sleepSignals.length;
    const byId = new Map(state.sleepSignals.map((record) => [record.id, record]));
    result.records.forEach((record) => {
      const at = new Date(record.at || "");
      if (!record.id || Number.isNaN(at.getTime())) return;
      byId.set(String(record.id), { ...record, at: at.toISOString(), signals: Array.isArray(record.signals) ? record.signals : [], synced: true });
    });
    state.sleepSignals = [...byId.values()].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 500);
    if (!options.deferRender) { saveState(); render(); }
    return { count: result.records.length, changed: state.sleepSignals.length !== previous };
  } catch {
    sleepSignalsSheetSupport = false;
    return { count: 0, changed: false };
  }
}

async function syncPendingSleepSignalsToSheet() {
  const records = state.sleepSignals.filter((record) => !record.synced);
  if (!SHEETS_WEB_APP_URL || !records.length) return;
  if (sleepSignalsSheetSupport !== true) {
    try {
      const support = await fetchSheetJson(`${SHEETS_WEB_APP_URL}?action=listSleepSignals&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`);
      sleepSignalsSheetSupport = Boolean(support.ok && Array.isArray(support.records));
    } catch { sleepSignalsSheetSupport = false; }
    if (!sleepSignalsSheetSupport) {
      setHint("Sinais salvos no aparelho. Publique a nova versão do Apps Script para sincronizar a aba SinaisSono.");
      return;
    }
  }
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "bulkAppendSleepSignals", records })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao sincronizar sinais.");
    const saved = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.sleepSignals = state.sleepSignals.map((record) => saved.has(record.id) ? { ...record, synced: true } : record);
    saveState();
  } catch (error) {
    setHint(`Sinais salvos neste aparelho, mas ainda não sincronizados: ${error.message}`);
  }
}

function sheetRecordToSleepDiary(record) {
  if (!record.napId && !record.id) return null;
  const id = String(record.napId || record.id);
  return {
    id,
    sleepEndPlace: sleepEndPlaceKey(record.sleepEndPlace),
    crib: yesNoKey(record.crib),
    cribHelp: yesNoKey(record.cribHelp),
    wakeMood: wakeMoodKey(record.wakeMood),
    sleepLatency: Number.isFinite(Number(record.sleepLatency)) && Number(record.sleepLatency) > 0 ? String(Number(record.sleepLatency)) : "",
    helpTypes: helpTypesFromLabel(record.helpTypes),
    feedingBeforeNap: record.feedingBeforeNap || "",
    pacifier: yesNoKey(record.pacifier),
    pacifierWake: yesNoKey(record.pacifierWake),
    synced: true
  };
}

function sleepEndPlaceKey(value) {
  const text = String(value || "").toLowerCase();
  if (text === "berço (com ajuda)" || text === "berco (com ajuda)" || text === "crib-help") return "crib-help";
  if (text === "berço (sozinha)" || text === "berco (sozinha)" || text === "crib-alone") return "crib-alone";
  if (text === "berço" || text === "berco" || text === "crib" || text === "sim" || text === "yes") return "crib-help";
  if (text === "colo" || text === "lap" || text === "não" || text === "nao" || text === "no") return "lap";
  return "";
}

function wakeMoodKey(value) {
  const text = String(value || "").toLowerCase();
  if (text === "feliz" || text === "happy") return "happy";
  if (text === "calma" || text === "calm") return "calm";
  if (text === "irritada" || text === "upset") return "upset";
  if (text === "chorando" || text === "crying") return "crying";
  return "";
}

function helpTypesFromLabel(value) {
  if (Array.isArray(value)) return normalizeHelpTypes(value);
  const text = String(value || "").toLowerCase();
  if (!text) return [];
  const selected = [];
  if (text.includes("colo") || text.includes("lap")) selected.push("lap");
  if (text.includes("balanço") || text.includes("balanco") || text.includes("rocking")) selected.push("rocking");
  if (text.includes("mão no peito") || text.includes("mao no peito") || text.includes("chest-hand")) selected.push("chest-hand");
  if (text.includes("chupeta") || text.includes("pacifier")) selected.push("pacifier");
  if (text.includes("voz") || text.includes("voice")) selected.push("voice");
  if (text.includes("shhhh") || text.includes("shush")) selected.push("shush");
  return selected;
}

function yesNoKey(value) {
  const text = String(value || "").toLowerCase();
  if (text === "yes" || text === "sim") return "yes";
  if (text === "no" || text === "nao" || text === "não") return "no";
  return "";
}

function mergeNaps(remoteNaps) {
  const byId = new Map(remoteNaps.map((nap) => [String(nap.id), nap]));
  state.naps
    .filter((nap) => !nap.synced)
    .forEach((nap) => byId.set(String(nap.id || napIdentity(nap)), nap));
  state.naps = Array.from(byId.values())
    .sort((a, b) => new Date(b.end) - new Date(a.end))
    .slice(0, 80);

  if (state.naps.length) {
    applyLastWakeFromLatestNap();
    applyProfileFromLatestNap();
  }
}

function mergeNights(remoteNights) {
  const byId = new Map();
  state.nights
    .filter((night) => !night.synced)
    .forEach((night) => byId.set(String(night.id || napIdentity(night)), night));
  remoteNights.forEach((night) => byId.set(String(night.id), night));
  state.nights = Array.from(byId.values())
    .sort((a, b) => new Date(b.end) - new Date(a.end))
    .slice(0, 80);

  if (state.nights.length) {
    if (state.nights[0].babyName) state.babyName = state.nights[0].babyName;
    if (!state.babyBirthDate && Number(state.nights[0].babyAge) > 0) state.babyAge = clamp(Number(state.nights[0].babyAge), 0, 36);
    applyVerifiedLiviaBirthDate(state);
    const latestNightEnd = new Date(state.nights[0].end);
    const currentCycle = new Date(state.cycleStartAt || "");
    const nightEndShouldResetCycle = !state.dayStartOverride
      || Number.isNaN(currentCycle.getTime())
      || latestNightEnd > currentCycle;
    if (!Number.isNaN(latestNightEnd.getTime()) && nightEndShouldResetCycle) {
      state.cycleStartAt = latestNightEnd.toISOString();
      state.dayStart = minutesToTime(dateToDayMinutes(latestNightEnd));
      state.dayStartOverride = false;
      if (!state.naps.length) state.lastWake = state.dayStart;
    }
    els.dayStart.value = state.dayStart;
    els.lastWake.value = state.lastWake;
    els.babyName.value = state.babyName;
    els.babyBirthDate.value = state.babyBirthDate || "";
    els.bedtime.value = state.bedtime;
  }
}

function mergeFeedings(remoteFeedings) {
  const byId = new Map();
  const localPumpOtherById = new Map(state.feedings.map((feeding) => [
    String(feeding.id || feedingIdentity(feeding)),
    Boolean(feeding.pumpOtherSide)
  ]));
  state.feedings
    .filter((feeding) => !feeding.synced)
    .forEach((feeding) => byId.set(String(feeding.id || feedingIdentity(feeding)), feeding));
  remoteFeedings.forEach((feeding) => byId.set(String(feeding.id), {
    ...feeding,
    pumpOtherSide: Boolean(feeding.pumpOtherSide) || localPumpOtherById.get(String(feeding.id)) === true
  }));
  state.feedings = dedupeFeedings(Array.from(byId.values()))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 160);
  hydrateFeedingOptions();
}

function mergeMeals(remoteMeals) {
  const byId = new Map(state.meals.filter((meal) => !meal.synced).map((meal) => [meal.id, meal]));
  remoteMeals.forEach((meal) => byId.set(meal.id, meal));
  state.meals = Array.from(byId.values())
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
}

function mergeDiapers(remoteDiapers) {
  const byId = new Map();
  state.diapers
    .filter((diaper) => !diaper.synced)
    .forEach((diaper) => byId.set(String(diaper.id || diaperIdentity(diaper)), diaper));
  remoteDiapers.forEach((diaper) => byId.set(String(diaper.id), diaper));
  state.diapers = dedupeDiapers(Array.from(byId.values()))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
}

function mergeTummyTimes(remoteTummyTimes) {
  const byId = new Map();
  state.tummyTimes
    .filter((item) => !item.synced)
    .forEach((item) => byId.set(String(item.id || tummyTimeIdentity(item)), item));
  remoteTummyTimes.forEach((item) => byId.set(String(item.id), item));
  state.tummyTimes = dedupeTummyTimes(Array.from(byId.values()))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
}

function mergeSleepDiary(remoteEntries) {
  state.sleepDiary = state.sleepDiary || {};
  remoteEntries.forEach((entry) => {
    const current = state.sleepDiary[entry.id];
    if (current && current.synced === false) return;
    state.sleepDiary[entry.id] = {
      sleepEndPlace: entry.sleepEndPlace || legacySleepEndPlace(entry.crib),
      crib: entry.crib || "",
      cribHelp: entry.cribHelp || "",
      wakeMood: entry.wakeMood || "",
      sleepLatency: entry.sleepLatency || "",
      helpTypes: normalizeHelpTypes(entry.helpTypes),
      feedingBeforeNap: entry.feedingBeforeNap || "",
      pacifier: entry.pacifier || "",
      pacifierWake: entry.pacifierWake || "",
      synced: true
    };
  });
}

function applyProfileFromLatestNap() {
  const latest = state.naps[0];
  if (!latest) return;

  if (latest.babyName) state.babyName = latest.babyName;
  if (!state.babyBirthDate && Number(latest.babyAge) > 0) state.babyAge = clamp(Number(latest.babyAge), 0, 36);
  applyVerifiedLiviaBirthDate(state);
  if (!state.nights.length && latest.dayStart) state.dayStart = latest.dayStart;

  els.babyName.value = state.babyName;
  els.babyBirthDate.value = state.babyBirthDate || "";
  els.dayStart.value = state.dayStart;
  els.bedtime.value = state.bedtime;
  els.lastWake.value = state.lastWake;
}

async function syncNapsToSheet(naps, statusMessage) {
  if (!SHEETS_WEB_APP_URL || !naps.length) return;

  const requiresUpsert = naps.some((nap) => nap.needsUpsert);
  const records = naps.map((nap) => sheetPayloadForNap(nap));
  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: requiresUpsert ? (records.length > 1 ? "bulkUpsertNaps" : "upsertNap")
      : (records.length > 1 ? "bulkAppend" : "append"),
    records,
    ...records[0]
  };

  try {
    setHint(statusMessage);
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar.");
    if (requiresUpsert && result.upsertSupported !== true) {
      throw new Error("Atualize a implantação do Apps Script para sincronizar edições de soneca.");
    }

    const syncedIds = new Set([...(result.inserted || []), ...(result.updated || []),
      ...(requiresUpsert ? [] : (result.skipped || []))].map(String));
    if (requiresUpsert && records.some((record) => !syncedIds.has(String(record.id)))) {
      throw new Error("A planilha não confirmou todas as edições de soneca.");
    }
    state.naps = state.naps.map((nap) => (
      syncedIds.has(String(nap.id || napIdentity(nap))) ? { ...nap, synced: true, needsUpsert: false } : nap
    ));
    state.nights = state.nights.map((night) => (
      syncedIds.has(String(night.id || napIdentity(night))) ? { ...night, synced: true, needsUpsert: false } : night
    ));
    saveState();

    const inserted = (result.inserted || []).length;
    const updated = (result.updated || []).length;
    const skipped = (result.skipped || []).length;
    setHint(records.length > 1
      ? `Google Sheets sincronizado: ${inserted} nova(s), ${updated} corrigida(s), ${skipped} já existia(m).`
      : "Registro salvo no aparelho e sincronizado com o Google Sheets."
    );
    return { ok: true, result };
  } catch (error) {
    setHint(`Registro salvo no aparelho, mas não foi enviado ao Google Sheets: ${error.message}`);
    return { ok: false, error };
  }
}

function sheetPayloadForNap(nap) {
  const prediction = calculatePrediction();
  const night = calculateNightSuggestion(prediction);
  const today = napsToday();
  const recordType = nap.type || "nap";
  const startedAt = new Date(nap.start);
  const endedAt = new Date(nap.end);
  const babyName = nap.babyName || state.babyName || "Bebê";
  const babyAge = Number(nap.babyAge || currentBabyAgeMonths() || 0);
  const dayStart = normalizeTimeField(nap.dayStart || state.dayStart || state.lastWake);
  const bedtime = recordType === "night" ? minutesToTime(dateToDayMinutes(startedAt)) : normalizeTimeField(nap.bedtime || state.bedtime);
  const lastWake = recordType === "night" ? minutesToTime(dateToDayMinutes(endedAt)) : normalizeTimeField(nap.lastWake || state.lastWake);
  const payload = {
    id: nap.id || napIdentity(nap),
    type: recordType,
    babyName,
    babyAge,
    dayStart,
    start: toLocalDateTimeValue(startedAt),
    end: toLocalDateTimeValue(endedAt),
    duration: safeDuration(nap),
    mood: recordType === "night" ? "Sono noturno" : moodLabel(nap.mood),
    lastWake,
    bedtime,
    sleep24: prediction.sleep24,
    napCount: napsToday().length,
    wakeWindow: `${formatDuration(prediction.minWindow)} - ${formatDuration(prediction.maxWindow)}`,
    nextWindow: nextWindowForSheet(prediction, night, today, recordType),
    nightSuggestion: recordType === "night" ? bedtime : minutesToTime(night.sleepTime || night.start),
    note: recordType === "night" ? nightAwakeningsNote(nap) : napGoalNote(nap)
  };
  return payload;
}

function nextWindowForSheet(prediction, night, today, recordType) {
  if (recordType === "night") return `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  if (rescueNap) return `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
  if (shouldKeepLateNapVisible(prediction, today, night) || shouldSuggestNapBeforeNight(prediction, today)) {
    return `${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}`;
  }
  return `Sem nova soneca · rotina ${minutesToTime(night.start)}`;
}

async function syncFeedingToSheet(feeding) {
  if (!SHEETS_WEB_APP_URL || !feeding) return;
  return syncFeedingsToSheet([feeding], "Mamada salva no aparelho. Enviando para o Google Sheets...");
}

async function syncPendingFeedingsToSheet() {
  state.feedings = dedupeFeedings(state.feedings)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 160);
  saveState();
  const pending = state.feedings.filter((record) => !record.synced);
  if (!pending.length) return;
  await syncFeedingsToSheet(pending, "Sincronizando mamadas pendentes com o Google Sheets...");
}

async function syncFeedingsToSheet(feedings, statusMessage) {
  if (!SHEETS_WEB_APP_URL || !feedings.length) return;
  const supported = await ensureFeedingSheetSupport(true);
  if (!supported) {
    setHint("Mamada salva no aparelho. Reimplante o Apps Script novo para criar/sincronizar a aba Mamadas.");
    return;
  }

  const records = feedings.map((feeding) => sheetPayloadForFeeding(feeding));
  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: records.length > 1 ? "bulkAppendFeedings" : "appendFeeding",
    records,
    ...records[0]
  };

  try {
    setHint(statusMessage);
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar mamada.");

    const syncedIds = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.feedings = state.feedings.map((feeding) => (
      syncedIds.has(String(feeding.id || feedingIdentity(feeding))) ? { ...feeding, synced: true } : feeding
    ));
    saveState();
    setHint("Mamada salva no aparelho e sincronizada com o Google Sheets.");
    window.setTimeout(refreshSharedRecordsNow, 1200);
  } catch (error) {
    setHint(`Mamada salva no aparelho, mas nao foi enviada ao Google Sheets: ${error.message}`);
  }
}

async function ensureFeedingSheetSupport(forceRetry = false) {
  if (feedingSheetSupport === true && !forceRetry) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listFeedings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    feedingSheetSupport = Boolean(result.ok && Array.isArray(result.records));
  } catch {
    if (!forceRetry) feedingSheetSupport = false;
    return false;
  }
  return feedingSheetSupport;
}

function sheetPayloadForFeeding(feeding) {
  const fedAt = new Date(feeding.at);
  return {
    id: feeding.id || feedingIdentity(feeding),
    babyName: feeding.babyName || state.babyName || "Bebê",
    babyAge: Number(feeding.babyAge || currentBabyAgeMonths() || 0),
    at: toLocalDateTimeValue(fedAt),
    type: feeding.type || "breast",
    typeLabel: feedingLabel(feeding),
    side: feeding.side || "",
    sideLabel: feedingSideLabel(feeding.side),
    pumpOtherSide: Boolean(feeding.pumpOtherSide),
    note: feeding.note || "",
    dayStart: normalizeTimeField(feeding.dayStart || state.dayStart)
  };
}

async function syncMealToSheet(meal) {
  if (!SHEETS_WEB_APP_URL || !meal) return;
  return syncMealsToSheet([meal]);
}

async function syncPendingMealsToSheet() {
  const pending = state.meals.filter((meal) => !meal.synced);
  if (pending.length) await syncMealsToSheet(pending);
}

async function syncMealsToSheet(meals) {
  if (!SHEETS_WEB_APP_URL || !meals.length) return;
  if (mealSheetSupport !== true) {
    try {
      const result = await fetchSheetJson(`${SHEETS_WEB_APP_URL}?action=listMeals&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`);
      mealSheetSupport = Boolean(result.ok && Array.isArray(result.records));
    } catch {
      mealSheetSupport = false;
    }
  }
  if (!mealSheetSupport) {
    setHint("Alimentação salva neste aparelho. Atualize o Apps Script para sincronizar entre celulares.");
    return;
  }
  const records = meals.map((meal) => ({
    id: meal.id,
    babyName: meal.babyName || state.babyName || "Bebê",
    at: toLocalDateTimeValue(new Date(meal.at)),
    food: meal.food,
    water: meal.water,
    mealType: meal.mealType || ""
  }));
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: records.length > 1 ? "bulkAppendMeals" : "appendMeal", records, ...records[0] })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar alimentação.");
    const syncedIds = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.meals = state.meals.map((meal) => syncedIds.has(meal.id) ? { ...meal, synced: true } : meal);
    saveState();
    setHint("Alimentação sincronizada com o Google Sheets.");
    window.setTimeout(refreshSharedRecordsNow, 1200);
  } catch (error) {
    setHint(`Alimentação salva neste aparelho, mas não sincronizada: ${error.message}`);
  }
}

async function deleteMealFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !mealSheetSupport) return;
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "deleteMeal", id })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao remover alimentação.");
  } catch (error) {
    setHint(`Alimentação removida do aparelho, mas não da planilha: ${error.message}`);
  }
}

async function loadPumpingsFromSheet(options = {}) {
  const { deferRender = false } = options;
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listPumpings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok || !Array.isArray(result.records)) {
      pumpingSheetSupport = false;
      return { count: 0, changed: false };
    }
    pumpingSheetSupport = true;
    const remotePumpings = result.records.map(sheetRecordToPumping).filter(Boolean);
    pumpingUseSheetSupport = Array.isArray(result.uses);
    const remoteUses = pumpingUseSheetSupport ? result.uses.map(sheetRecordToPumpingUse).filter(Boolean) : [];
    pumpingMergeSheetSupport = Array.isArray(result.merges);
    const remoteMerges = pumpingMergeSheetSupport ? result.merges.map(sheetRecordToPumpingMerge).filter(Boolean) : [];
    pumpingDiscardSheetSupport = Array.isArray(result.discards);
    const remoteDiscards = pumpingDiscardSheetSupport ? result.discards.map(sheetRecordToPumpingDiscard).filter(Boolean) : [];
    const localPending = state.pumpings.filter((record) => !record.synced);
    const byId = new Map(localPending.map((record) => [String(record.id), record]));
    remotePumpings.forEach((record) => byId.set(String(record.id), record));
    state.pumpings = Array.from(byId.values()).sort((a, b) => new Date(b.at) - new Date(a.at));
    const localUses = pumpingUseSheetSupport ? state.pumpingUses.filter((record) => !record.synced) : state.pumpingUses;
    const usesById = new Map(localUses.map((record) => [String(record.id), record]));
    remoteUses.forEach((record) => usesById.set(String(record.id), record));
    state.pumpingUses = Array.from(usesById.values()).sort((a, b) => new Date(b.at) - new Date(a.at));
    const localMerges = pumpingMergeSheetSupport ? state.pumpingMerges.filter((record) => !record.synced) : state.pumpingMerges;
    const mergesById = new Map(localMerges.map((record) => [String(record.id), record]));
    remoteMerges.forEach((record) => mergesById.set(String(record.id), record));
    state.pumpingMerges = Array.from(mergesById.values()).sort((a, b) => new Date(a.at) - new Date(b.at));
    const localDiscards = pumpingDiscardSheetSupport ? state.pumpingDiscards.filter((record) => !record.synced) : state.pumpingDiscards;
    const discardsById = new Map(localDiscards.map((record) => [String(record.id), record]));
    remoteDiscards.forEach((record) => discardsById.set(String(record.id), record));
    state.pumpingDiscards = Array.from(discardsById.values()).sort((a, b) => new Date(b.at) - new Date(a.at));
    if (result.plan && state.pumpingPlan?.synced !== false) {
      state.pumpingPlan = normalizeRemotePumpingPlan(result.plan);
    }
    if (!deferRender) { saveState(); render(); }
    return { count: remotePumpings.length + remoteUses.length + remoteMerges.length + remoteDiscards.length, changed: Boolean(remotePumpings.length || remoteUses.length || remoteMerges.length || remoteDiscards.length || result.plan) };
  } catch (error) {
    return { count: 0, changed: false, error: `Nao consegui carregar o estoque: ${error.message}` };
  }
}

function sheetRecordToPumping(record) {
  const at = new Date(record.at || "");
  const amountMl = Math.round(Number(record.amountMl) || 0);
  if (!record.id || Number.isNaN(at.getTime()) || amountMl < 1) return null;
  return { id: String(record.id), babyName: record.babyName || "", babyAge: Number(record.babyAge || 0), at: at.toISOString(), side: ["left", "right", "both"].includes(record.side) ? record.side : "both", amountMl, note: record.note || "", synced: true };
}

function sheetRecordToPumpingUse(record) {
  const at = new Date(record.at || "");
  const amountMl = Math.round(Number(record.amountMl) || 0);
  if (!record.id || Number.isNaN(at.getTime()) || amountMl < 1) return null;
  return { id: String(record.id), babyName: record.babyName || "", at: at.toISOString(), amountMl, synced: true };
}

function sheetRecordToPumpingMerge(record) {
  const at = new Date(record.at || "");
  if (!record.id || !record.sourceId || !record.targetId || record.sourceId === record.targetId || Number.isNaN(at.getTime())) return null;
  return { id: String(record.id), sourceId: String(record.sourceId), targetId: String(record.targetId), at: at.toISOString(), synced: true };
}

function sheetRecordToPumpingDiscard(record) {
  const at = new Date(record.at || "");
  const sourceIds = Array.isArray(record.sourceIds) ? record.sourceIds.map(String).filter(Boolean) : [];
  const amountMl = Math.round(Number(record.amountMl) || 0);
  if (!record.id || Number.isNaN(at.getTime()) || !sourceIds.length || amountMl < 1) return null;
  return { id: String(record.id), at: at.toISOString(), sourceIds, amountMl, synced: true };
}

function isPumpingUseRecord(record) {
  return String(record?.id || "").startsWith("pump-use-");
}

function normalizeRemotePumpingPlan(plan) {
  const target = new Date(plan.targetAt || "");
  return {
    ...defaultState.pumpingPlan,
    active: Boolean(plan.active),
    targetAt: Number.isNaN(target.getTime()) ? "" : target.toISOString(),
    coverageHours: Math.min(24, Math.max(1, Number(plan.coverageHours) || 8)),
    mlPerFeeding: Math.min(500, Math.max(10, Number(plan.mlPerFeeding) || 150)),
    initialStoredMl: Math.max(0, Number(plan.initialStoredMl) || 0),
    preferredSide: "left",
    startedAt: plan.startedAt || null,
    updatedAt: plan.updatedAt || null,
    synced: true
  };
}

async function syncPumpingToSheet(record) {
  if (!record) return;
  await syncPumpingsToSheet([record]);
}

async function syncPumpingUseToSheet(record) {
  if (!record) return;
  await syncPumpingUsesToSheet([record]);
}

async function syncPendingPumpingsToSheet() {
  const pending = state.pumpings.filter((record) => !record.synced);
  if (pending.length) await syncPumpingsToSheet(pending);
}

async function syncPendingPumpingUsesToSheet() {
  const pending = state.pumpingUses.filter((record) => !record.synced);
  if (pending.length) await syncPumpingUsesToSheet(pending);
}

async function syncPendingPumpingMergesToSheet() {
  const pending = state.pumpingMerges.filter((record) => !record.synced);
  if (pending.length) await syncPumpingMergesToSheet(pending);
}

async function syncPendingPumpingDiscardsToSheet() {
  const pending = state.pumpingDiscards.filter((record) => !record.synced);
  if (pending.length) await syncPumpingDiscardsToSheet(pending);
}

async function syncPumpingDiscardToSheet(record) {
  await syncPumpingDiscardsToSheet([record]);
}

async function syncPumpingDiscardsToSheet(records) {
  if (!SHEETS_WEB_APP_URL || !records.length) return;
  if (!await ensurePumpingDiscardSheetSupport()) {
    setHint("Descarte salvo neste aparelho. Atualize e reimplante o Apps Script para sincronizar os potes.");
    return;
  }
  try {
    const payloadRecords = records.map((record) => ({ ...record, at: toLocalDateTimeValue(new Date(record.at)) }));
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: records.length > 1 ? "bulkAppendPumpingDiscards" : "appendPumpingDiscard", records: payloadRecords, ...payloadRecords[0] }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao descartar potes vencidos.");
    const ids = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.pumpingDiscards = state.pumpingDiscards.map((record) => ids.has(String(record.id)) ? { ...record, synced: true } : record);
    saveState();
  } catch (error) {
    setHint(`Descarte salvo neste aparelho, mas não sincronizado: ${error.message}`);
  }
}

async function ensurePumpingDiscardSheetSupport() {
  if (pumpingDiscardSheetSupport === true) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listPumpings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    pumpingDiscardSheetSupport = Boolean(result.ok && Array.isArray(result.discards));
  } catch {
    pumpingDiscardSheetSupport = false;
  }
  return pumpingDiscardSheetSupport;
}

async function syncPumpingMergeToSheet(record) {
  await syncPumpingMergesToSheet([record]);
}

async function syncPumpingMergesToSheet(records) {
  if (!SHEETS_WEB_APP_URL || !records.length) return;
  if (!await ensurePumpingMergeSheetSupport()) {
    setHint("Unificação salva neste aparelho. Atualize e reimplante o Apps Script para sincronizar os potes.");
    return;
  }
  try {
    const payloadRecords = records.map((record) => ({ ...record, at: toLocalDateTimeValue(new Date(record.at)) }));
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: records.length > 1 ? "bulkAppendPumpingMerges" : "appendPumpingMerge", records: payloadRecords, ...payloadRecords[0] }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao unificar potes.");
    const ids = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.pumpingMerges = state.pumpingMerges.map((record) => ids.has(String(record.id)) ? { ...record, synced: true } : record);
    saveState();
  } catch (error) {
    setHint(`Unificação salva neste aparelho, mas não sincronizada: ${error.message}`);
  }
}

async function ensurePumpingMergeSheetSupport() {
  if (pumpingMergeSheetSupport === true) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listPumpings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    pumpingMergeSheetSupport = Boolean(result.ok && Array.isArray(result.merges));
  } catch {
    pumpingMergeSheetSupport = false;
  }
  return pumpingMergeSheetSupport;
}

async function syncPumpingsToSheet(records) {
  if (!SHEETS_WEB_APP_URL || !records.length) return;
  if (!await ensurePumpingSheetSupport(true)) {
    setHint("Estoque salvo no aparelho. Atualize e reimplante o Apps Script para sincronizar as abas Ordenhas e PlanoOrdenha.");
    return;
  }
  try {
    const payloadRecords = records.map((record) => ({ ...record, at: toLocalDateTimeValue(new Date(record.at)) }));
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: records.length > 1 ? "bulkAppendPumpings" : "appendPumping", records: payloadRecords, ...payloadRecords[0] }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar no estoque.");
    pumpingSheetSupport = true;
    const ids = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.pumpings = state.pumpings.map((record) => ids.has(String(record.id)) ? { ...record, synced: true } : record);
    saveState();
  } catch (error) {
    setHint(`Estoque salvo no aparelho, mas não sincronizado: ${error.message}`);
  }
}

async function syncPumpingUsesToSheet(records) {
  if (!SHEETS_WEB_APP_URL || !records.length) return;
  if (!await ensurePumpingUseSheetSupport()) {
    setHint("Uso salvo neste aparelho. Atualize e reimplante o Apps Script para sincronizar a aba UsoEstoque.");
    return;
  }
  try {
    const payloadRecords = records.map((record) => ({ ...record, at: toLocalDateTimeValue(new Date(record.at)) }));
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: records.length > 1 ? "bulkAppendPumpingUses" : "appendPumpingUse", records: payloadRecords, ...payloadRecords[0] }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao registrar o uso.");
    const ids = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.pumpingUses = state.pumpingUses.map((record) => ids.has(String(record.id)) ? { ...record, synced: true } : record);
    saveState();
    const removedWhileSaving = [...ids].filter((id) => !state.pumpingUses.some((record) => String(record.id) === id));
    await Promise.all(removedWhileSaving.map(deletePumpingUseFromSheet));
  } catch (error) {
    setHint(`Uso salvo neste aparelho, mas não sincronizado: ${error.message}`);
  }
}

async function ensurePumpingUseSheetSupport() {
  if (pumpingUseSheetSupport === true) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listPumpings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    pumpingUseSheetSupport = Boolean(result.ok && Array.isArray(result.uses));
  } catch {
    pumpingUseSheetSupport = false;
  }
  return pumpingUseSheetSupport;
}

async function syncPumpingPlanToSheet() {
  if (!SHEETS_WEB_APP_URL || state.pumpingPlan?.synced !== false) return;
  if (!await ensurePumpingSheetSupport(true)) {
    setHint("Plano salvo no aparelho. Atualize e reimplante o Apps Script para sincronizar o estoque.");
    return;
  }
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "setPumpingPlan", ...state.pumpingPlan }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao salvar plano.");
    state.pumpingPlan.synced = true;
    saveState();
  } catch (error) {
    setHint(`Plano salvo no aparelho, mas não sincronizado: ${error.message}`);
  }
}

async function ensurePumpingSheetSupport(forceRetry = false) {
  if (pumpingSheetSupport === true && !forceRetry) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listPumpings&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    pumpingSheetSupport = Boolean(result.ok && Array.isArray(result.records));
  } catch {
    if (!forceRetry) pumpingSheetSupport = false;
    return false;
  }
  return pumpingSheetSupport;
}

async function deletePumpingFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !id) return false;
  if (!await ensurePumpingSheetSupport(true)) return false;
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "deletePumping", id }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao excluir o registro.");
    return true;
  } catch (error) {
    setHint(`Registro removido deste aparelho, mas não da planilha: ${error.message}`);
    return false;
  }
}

async function deletePumpingUseFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !await ensurePumpingUseSheetSupport()) return false;
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "deletePumpingUse", id }) });
    const result = await response.json();
    return Boolean(result.ok);
  } catch {
    return false;
  }
}

async function syncDiaperToSheet(diaper) {
  if (!SHEETS_WEB_APP_URL || !diaper) return;
  return syncDiapersToSheet([diaper], "Troca salva no aparelho. Enviando para o Google Sheets...");
}

async function syncPendingDiapersToSheet() {
  state.diapers = dedupeDiapers(state.diapers)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
  saveState();
  const pending = state.diapers.filter((record) => !record.synced);
  if (!pending.length) return;
  await syncDiapersToSheet(pending, "Sincronizando fraldas pendentes com o Google Sheets...");
}

async function syncDiapersToSheet(diapers, statusMessage) {
  if (!SHEETS_WEB_APP_URL || !diapers.length) return;
  const supported = await ensureDiaperSheetSupport(true);
  if (!supported) {
    setHint("Troca salva no aparelho. Reimplante o Apps Script novo para criar/sincronizar a aba Fraldas.");
    return;
  }

  const records = diapers.map((diaper) => sheetPayloadForDiaper(diaper));
  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: records.length > 1 ? "bulkAppendDiapers" : "appendDiaper",
    records,
    ...records[0]
  };

  try {
    setHint(statusMessage);
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar fralda.");

    const syncedIds = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.diapers = state.diapers.map((diaper) => (
      syncedIds.has(String(diaper.id || diaperIdentity(diaper))) ? { ...diaper, synced: true } : diaper
    ));
    saveState();
    setHint("Troca salva no aparelho e sincronizada com o Google Sheets.");
  } catch (error) {
    setHint(`Troca salva no aparelho, mas nao foi enviada ao Google Sheets: ${error.message}`);
  }
}

async function ensureDiaperSheetSupport(forceRetry = false) {
  if (diaperSheetSupport === true && !forceRetry) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listDiapers&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    diaperSheetSupport = Boolean(result.ok && Array.isArray(result.records));
  } catch {
    if (!forceRetry) diaperSheetSupport = false;
    return false;
  }
  return diaperSheetSupport;
}

function sheetPayloadForDiaper(diaper) {
  const changedAt = new Date(diaper.at);
  const type = diaperTypeKey(diaper.type);
  return {
    id: diaper.id || diaperIdentity(diaper),
    babyName: diaper.babyName || state.babyName || "Bebê",
    babyAge: Number(diaper.babyAge || currentBabyAgeMonths() || 0),
    at: toLocalDateTimeValue(changedAt),
    type,
    typeLabel: diaperTypeLabel(type),
    hasPoop: diaperHasPoop({ type }) ? "Sim" : "Não",
    dayStart: normalizeTimeField(diaper.dayStart || state.dayStart)
  };
}

async function syncTummyTimeToSheet(tummyTime) {
  if (!SHEETS_WEB_APP_URL || !tummyTime) return;
  return syncTummyTimesToSheet([tummyTime], "Tummy time salvo no aparelho. Enviando para o Google Sheets...");
}

async function syncPendingTummyTimesToSheet() {
  state.tummyTimes = dedupeTummyTimes(state.tummyTimes)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 240);
  saveState();
  const pending = state.tummyTimes.filter((record) => !record.synced);
  if (!pending.length) return;
  await syncTummyTimesToSheet(pending, "Sincronizando tummy times pendentes com o Google Sheets...");
}

async function syncTummyTimesToSheet(tummyTimes, statusMessage) {
  if (!SHEETS_WEB_APP_URL || !tummyTimes.length) return;
  const supported = await ensureTummyTimeSheetSupport(true);
  if (!supported) {
    setHint("Tummy time salvo no aparelho. Reimplante o Apps Script novo para criar/sincronizar a aba TummyTime.");
    return;
  }

  const records = tummyTimes.map((item) => sheetPayloadForTummyTime(item));
  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: records.length > 1 ? "bulkAppendTummyTimes" : "appendTummyTime",
    records,
    ...records[0]
  };

  try {
    setHint(statusMessage);
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar tummy time.");

    const syncedIds = new Set([...(result.inserted || []), ...(result.skipped || [])].map(String));
    state.tummyTimes = state.tummyTimes.map((item) => (
      syncedIds.has(String(item.id || tummyTimeIdentity(item))) ? { ...item, synced: true } : item
    ));
    saveState();
    setHint("Tummy time salvo no aparelho e sincronizado com o Google Sheets.");
  } catch (error) {
    setHint(`Tummy time salvo no aparelho, mas nao foi enviado ao Google Sheets: ${error.message}`);
  }
}

async function ensureTummyTimeSheetSupport(forceRetry = false) {
  if (tummyTimeSheetSupport === true && !forceRetry) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listTummyTimes&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    tummyTimeSheetSupport = Boolean(result.ok && Array.isArray(result.records));
  } catch {
    if (!forceRetry) tummyTimeSheetSupport = false;
    return false;
  }
  return tummyTimeSheetSupport;
}

function sheetPayloadForTummyTime(tummyTime) {
  const startedAt = new Date(tummyTime.at);
  return {
    id: tummyTime.id || tummyTimeIdentity(tummyTime),
    babyName: tummyTime.babyName || state.babyName || "Bebê",
    babyAge: Number(tummyTime.babyAge || currentBabyAgeMonths() || 0),
    at: toLocalDateTimeValue(startedAt),
    duration: clamp(Math.round(Number(tummyTime.duration) || 0), 1, 120),
    dayStart: normalizeTimeField(tummyTime.dayStart || state.dayStart)
  };
}

async function syncSleepDiaryEntryToSheet(napId) {
  if (!SHEETS_WEB_APP_URL || !napId) return;
  return syncSleepDiaryToSheet([napId], "Diário salvo no aparelho. Enviando para o Google Sheets...");
}

async function syncPendingSleepDiaryToSheet() {
  const pendingIds = Object.entries(state.sleepDiary || {})
    .filter(([, entry]) => entry && entry.synced === false)
    .map(([id]) => id);
  if (!pendingIds.length) return;
  await syncSleepDiaryToSheet(pendingIds, "Sincronizando diário do sono com o Google Sheets...");
}

async function syncSleepDiaryToSheet(napIds, statusMessage) {
  if (!SHEETS_WEB_APP_URL || !napIds.length) return;
  const supported = await ensureSleepDiarySheetSupport(true);
  if (!supported) {
    setHint("Diário salvo no aparelho. Reimplante o Apps Script novo para criar/sincronizar a aba DiarioSono.");
    return;
  }

  const records = napIds
    .map((napId) => sheetPayloadForSleepDiary(napId))
    .filter(Boolean);
  if (!records.length) return;

  const payload = {
    token: SHEETS_SHARED_TOKEN,
    action: records.length > 1 ? "bulkUpsertSleepDiary" : "upsertSleepDiary",
    records,
    ...records[0]
  };

  try {
    setHint(statusMessage);
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao gravar diário.");

    const syncedIds = new Set([...(result.inserted || []), ...(result.updated || []), ...(result.skipped || [])].map(String));
    syncedIds.forEach((id) => {
      if (state.sleepDiary[id]) state.sleepDiary[id] = { ...state.sleepDiary[id], synced: true };
    });
    saveState();
    setHint("Diário do sono sincronizado com o Google Sheets.");
  } catch (error) {
    setHint(`Diário salvo no aparelho, mas não foi enviado ao Google Sheets: ${error.message}`);
  }
}

async function ensureSleepDiarySheetSupport(forceRetry = false) {
  if (sleepDiarySheetSupport === true && !forceRetry) return true;
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=listSleepDiary&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`;
    const result = await fetchSheetJson(url);
    sleepDiarySheetSupport = Boolean(result.ok && Array.isArray(result.records));
  } catch {
    if (!forceRetry) sleepDiarySheetSupport = false;
    return false;
  }
  return sleepDiarySheetSupport;
}

function sheetPayloadForSleepDiary(napId) {
  const entry = sleepDiaryEntry(napId);
  const nap = state.naps.find((item) => String(item.id || napIdentity(item)) === String(napId));
  if (!nap || !entry) return null;

  const orderedNaps = state.naps
    .filter((item) => recordDateInputValue(item) === recordDateInputValue(nap))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const napNumber = orderedNaps.findIndex((item) => String(item.id || napIdentity(item)) === String(napId)) + 1;
  const startedAt = new Date(nap.start);
  const endedAt = new Date(nap.end);

  return {
    id: napId,
    napId,
    babyName: nap.babyName || state.babyName || "Bebê",
    babyAge: Number(nap.babyAge || currentBabyAgeMonths() || 0),
    date: dateInputValue(startedAt),
    napNumber,
    start: toLocalDateTimeValue(startedAt),
    end: toLocalDateTimeValue(endedAt),
    duration: safeDuration(nap),
    wakeWindowUsed: wakeWindowUsedForNap(nap),
    wakeWindowUsedLabel: formatDuration(wakeWindowUsedForNap(nap)),
    sleepEndPlace: entry.sleepEndPlace || legacySleepEndPlace(entry.crib),
    sleepEndPlaceLabel: sleepEndPlaceLabel(entry.sleepEndPlace || legacySleepEndPlace(entry.crib)),
    cribHelp: entry.cribHelp || "",
    cribHelpLabel: yesNoLabel(entry.cribHelp),
    wakeMood: entry.wakeMood || "",
    wakeMoodLabel: wakeMoodLabel(entry.wakeMood),
    sleepLatency: Number(entry.sleepLatency) || "",
    helpTypes: normalizeHelpTypes(entry.helpTypes),
    helpTypesLabel: helpTypesLabel(entry.helpTypes),
    feedingBeforeNap: feedingBeforeNapLabel(nap),
    crib: entry.crib || "",
    cribLabel: yesNoLabel(entry.crib),
    pacifier: entry.pacifier || "",
    pacifierLabel: yesNoLabel(entry.pacifier),
    pacifierWake: entry.pacifierWake || "",
    pacifierWakeLabel: yesNoLabel(entry.pacifierWake)
  };
}

function yesNoLabel(value) {
  if (value === "yes") return "Sim";
  if (value === "no") return "Não";
  return "";
}

function sleepEndPlaceLabel(value) {
  if (value === "crib" || value === "crib-help") return "Berço (com ajuda)";
  if (value === "crib-alone") return "Berço (sozinha)";
  if (value === "lap") return "Colo";
  return "";
}

function wakeMoodLabel(value) {
  if (value === "happy") return "Feliz";
  if (value === "calm") return "Calma";
  if (value === "upset") return "Irritada";
  if (value === "crying") return "Chorando";
  return "";
}

function helpTypesLabel(value) {
  const labels = {
    lap: "colo",
    rocking: "balanço",
    "chest-hand": "mão no peito",
    pacifier: "chupeta",
    voice: "voz",
    shush: "shhhh"
  };
  return normalizeHelpTypes(value).map((item) => labels[item]).filter(Boolean).join(", ");
}

async function deleteNapFromSheet(id, options = {}) {
  if (!SHEETS_WEB_APP_URL || !id) return { ok: false };

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "delete",
        id
      })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao remover.");
    if (!options.silent) setHint("Soneca removida do aparelho e do Google Sheets.");
    return { ok: true, deleted: Boolean(result.deleted) };
  } catch (error) {
    if (!options.silent) setHint(`Soneca removida do aparelho, mas não foi removida do Google Sheets: ${error.message}`);
    return { ok: false, error };
  }
}

async function deleteFeedingFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !id) return;

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "deleteFeeding",
        id
      })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao remover mamada.");
    setHint("Mamada removida do aparelho e do Google Sheets.");
  } catch (error) {
    setHint(`Mamada removida do aparelho, mas nao foi removida do Google Sheets: ${error.message}`);
  }
}

async function deleteDiaperFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !id) return;

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "deleteDiaper",
        id
      })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao remover fralda.");
    setHint("Troca removida do aparelho e do Google Sheets.");
  } catch (error) {
    setHint(`Troca removida do aparelho, mas nao foi removida do Google Sheets: ${error.message}`);
  }
}

async function deleteTummyTimeFromSheet(id) {
  if (!SHEETS_WEB_APP_URL || !id) return;

  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: SHEETS_SHARED_TOKEN,
        action: "deleteTummyTime",
        id
      })
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao remover tummy time.");
    setHint("Tummy time removido do aparelho e do Google Sheets.");
  } catch (error) {
    setHint(`Tummy time removido do aparelho, mas não foi removido do Google Sheets: ${error.message}`);
  }
}

function pumpingOpportunityAt(at = new Date()) {
  if (!pumpingPlanIsActive(at) || !window.PumpingCalculations) return null;
  const target = new Date(state.pumpingPlan?.targetAt || "");
  const todayStart = new Date(new Date(at).setHours(0, 0, 0, 0));
  const plan = PumpingCalculations.calculatePlan(state.pumpingPlan, state.pumpings, state.feedings, at, state.pumpingUses,
    { now: stockInventoryAt(at).availableMl, beforeToday: stockInventoryAt(todayStart).availableMl,
      target: stockInventoryAt(target, at).availableMl, beforeTodayTarget: stockInventoryAt(target, todayStart).availableMl });
  if (!plan.remainingMl || !plan.dailyTargetMl) return null;
  const todayTotals = pumpingTotalsToday();
  const todayTotal = todayTotals.left + todayTotals.right;
  if (todayTotal >= plan.dailyTargetMl) return null;
  const availability = PumpingCalculations.recommendationAvailability(state.feedings, state.pumpings, at);
  const preferred = PumpingCalculations.suggestedSide(state.feedings, state.pumpings, state.pumpingPlan);
  const sideTargets = PumpingCalculations.dailySideTargets(plan);
  const candidates = [preferred === "right" ? "right" : "left", preferred === "right" ? "left" : "right"];
  const side = candidates.find((candidate) => (
    availability[candidate]?.available
    && todayTotals[candidate] < sideTargets[candidate]
  ));
  if (!side) return null;
  return {
    side,
    sideLabel: side === "left" ? "esquerdo" : "direito",
    remainingToday: Math.max(0, Math.round(plan.dailyTargetMl - todayTotal)),
    remainingSide: Math.max(0, Math.round(sideTargets[side] - todayTotals[side])),
    simultaneous: availability.allowsSimultaneousPumping
  };
}

function nextPumpingReminder(now = new Date()) {
  if (!pumpingPlanIsActive(now) || state.activeNightStart || pumpingOpportunityAt(now)) return null;
  const currentAvailability = PumpingCalculations.recommendationAvailability(state.feedings, state.pumpings, now);
  let maxDelayMinutes = 6 * 60;
  if (currentAvailability.forecast?.minutesUntil > 0) {
    maxDelayMinutes = Math.min(maxDelayMinutes, Math.max(0, currentAvailability.forecast.minutesUntil - 30));
  }
  for (let delay = 1; delay <= maxDelayMinutes; delay += 1) {
    const at = new Date(now.getTime() + delay * 60000);
    const opportunity = pumpingOpportunityAt(at);
    if (!opportunity) continue;
    return {
      absoluteAt: at.toISOString(),
      title: "Hora de guardar leite 💧",
      body: `Peito ${opportunity.sideLabel} disponível. Faltam ${opportunity.remainingToday} ml para a meta de hoje (${opportunity.remainingSide} ml neste peito).`,
      tag: "soneca-estoque-oportunidade"
    };
  }
  return null;
}

function schedulePumpingReminder(reminder) {
  if (!reminder || !canNotify()) return;
  const delay = new Date(reminder.absoluteAt).getTime() - Date.now();
  if (delay <= 0) return;
  notificationTimers.push(setTimeout(() => {
    const opportunity = pumpingOpportunityAt(new Date());
    if (!opportunity) {
      scheduleCurrentNotifications();
      return;
    }
    notify(
      reminder.title,
      `Peito ${opportunity.sideLabel} disponível. Faltam ${opportunity.remainingToday} ml para a meta de hoje (${opportunity.remainingSide} ml neste peito).`,
      reminder.tag
    );
  }, delay));
}

function notifyImmediatePumpingOpportunity(feeding) {
  if (!canNotify() || !feeding?.pumpOtherSide) return;
  const opportunity = pumpingOpportunityAt(new Date());
  if (!opportunity?.simultaneous) return;
  notify(
    "Retirada durante a mamada 💧",
    `Enquanto ${babyDisplayName()} mama, o peito ${opportunity.sideLabel} está disponível. Meta desta oportunidade: até ${opportunity.remainingSide} ml.`,
    `soneca-estoque-mamada-${feeding.id || new Date(feeding.at).getTime()}`
  );
}

function scheduleUpcomingNotifications() {
  clearNotificationTimers();
  if (!canNotify() || state.activeNapStart || state.activeNightStart) return;
  const prediction = calculatePrediction();
  const night = calculateNightSuggestion(prediction);
  const now = nowMinutes();
  const minutesToWindow = minutesUntilReminder(prediction.start, now);
  const today = napsToday();
  const hasNapSlot = (shouldSuggestNapBeforeNight(prediction, today) || shouldKeepLateNapVisible(prediction, today, night))
    && !shouldSkipNextNapForNight(prediction, night);
  const tummyReminders = tummyTimeSuggestionReminders(prediction, now);
  const pumpingReminder = nextPumpingReminder(new Date());
  const reminders = [
    {
      at: prediction.adaptive.observeStart,
      title: "😴 Possível sono: observe os sinais",
      body: prediction.adaptive.nightDeficit >= 75
        ? `A noite foi mais curta que o habitual. A Lívia pode precisar descansar antes da janela ${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}.`
        : `Última soneca: ${prediction.adaptive.lastNapMinutes === null ? "sem registro" : formatDuration(prediction.adaptive.lastNapMinutes)}. Observe os sinais antes da janela ${minutesToTime(prediction.start)}–${minutesToTime(prediction.end)}.`,
      tag: "soneca-possivel-sono",
      catchUpUntil: prediction.start
    },
    {
      at: prediction.start,
      title: "Janela de soneca aberta",
      body: `A janela começou. Alvo provável perto de ${minutesToTime(prediction.target)}.`,
      tag: "soneca-janela-aberta"
    },
    {
      at: night.start - 30,
      title: "Rotina noturna chegando",
      body: `Rotina sugerida por volta de ${minutesToTime(night.start)} para tentar dormir perto de ${minutesToTime(night.sleepTime)}.`,
      tag: "soneca-noite-chegando",
      catchUpUntil: night.start
    },
    {
      at: night.start,
      title: "Rotina noturna sugerida",
      body: `Bom momento para rotina calma. Alvo de dormir perto de ${minutesToTime(night.sleepTime)}.`,
      tag: "soneca-noite"
    }
  ];
  const lastSignal = state.sleepSignals[0];
  if (lastSignal?.response === "remind15") {
    const at = new Date(new Date(lastSignal.at).getTime() + 15 * 60000);
    if (at > new Date()) reminders.push({ at: at.getHours() * 60 + at.getMinutes(), absoluteAt: at.toISOString(),
      title: "😴 Observe os sinais novamente", body: "Confira como a Lívia está; ofereça descanso se ela estiver receptiva.", tag: "soneca-sinais-retorno" });
  }
  reminders.push(...tummyReminders);
  if (pumpingReminder) {
    schedulePumpingReminder(pumpingReminder);
    reminders.push(pumpingReminder);
  }
  const medicationReminders = upcomingMedicationReminders();
  medicationReminders.forEach(scheduleMedicationReminder);
  reminders.push(...medicationReminders);
  if (!hasNapSlot) {
    reminders.splice(0, 2);
  }
  reminders.filter((reminder) => reminder !== pumpingReminder && !medicationReminders.includes(reminder)).forEach((reminder) => {
    applyFriendlyReminderCopy(reminder, prediction, night);
    scheduleReminder(reminder, now);
  });
  syncRemoteNotificationSchedule(reminders, now);
  const nextReminder = nextUpcomingReminder(reminders, now);
  const nextReminderDelay = nextReminder ? nextReminder.delay : null;
  updateNotificationHelp(hasNapSlot && minutesToWindow <= 15
    ? "Janela de soneca próxima. O lembrete deve aparecer agora."
    : nextReminderDelay
      ? `Próximo lembrete previsto em ${formatDuration(nextReminderDelay)} (${minutesToTime(nextReminder.at)}).`
      : "Não há outro lembrete previsto para as próximas horas."
  );
}

function scheduleCurrentNotifications() {
  if (state.activeNapStart) {
    scheduleActiveNapNotifications();
    return;
  }
  if (state.activeNightStart) {
    scheduleActiveNightNotifications();
    return;
  }
  scheduleUpcomingNotifications();
}

function scheduleActiveNightNotifications() {
  if (!canNotify() || !state.activeNightStart) return;
  clearNotificationTimers();
  const medicationReminders = upcomingMedicationReminders();
  medicationReminders.forEach(scheduleMedicationReminder);

  if (state.activeNightAwakeStart) {
    syncRemoteNotificationScheduleAbsolute(medicationReminders);
    updateNotificationHelp("O alerta de duração será recalculado quando ela voltar a dormir.");
    return;
  }

  const plan = activeNightSleepAlertPlan();
  if (!plan) { syncRemoteNotificationScheduleAbsolute(medicationReminders); return; }
  const reminder = {
    at: plan.at.toISOString(),
    title: "Sono noturno longo 🌙",
    body: activeNightSleepAlertBody(plan),
    tag: "soneca-noite-duracao"
  };
  const delay = plan.at.getTime() - Date.now();

  if (delay > 0) {
    notificationTimers.push(setTimeout(() => {
      const currentPlan = activeNightSleepAlertPlan();
      if (!currentPlan || state.activeNightAwakeStart) return;
      if (currentPlan.slept < currentPlan.threshold) {
        scheduleActiveNightNotifications();
        return;
      }
      markActiveNightNoticeSent(reminder.tag);
      notify(reminder.title, activeNightSleepAlertBody(currentPlan), reminder.tag);
    }, delay));
    syncRemoteNotificationScheduleAbsolute([reminder, ...medicationReminders]);
    updateNotificationHelp(`Alerta de duração desta noite previsto em ${formatDuration(delay / 60000)}.`);
    return;
  }

  syncRemoteNotificationScheduleAbsolute(medicationReminders);
  if (plan.slept >= plan.threshold && !wasActiveNightNoticeSent(reminder.tag)) {
    markActiveNightNoticeSent(reminder.tag);
    notify(reminder.title, reminder.body, reminder.tag);
  }
  updateNotificationHelp("O marco de duração da noite já foi atingido.");
}

function activeNightSleepAlertPlan() {
  const startedAt = new Date(state.activeNightStart || "");
  if (Number.isNaN(startedAt.getTime())) return null;
  const goal = sleepGoalsForAge(currentBabyAgeMonths()).night;
  const threshold = goal + NIGHT_SLEEP_ALERT_GRACE_MINUTES;
  const now = new Date();
  const awakenings = activeNightAwakeningsUntil(now);
  const completedAwake = totalAwakeMinutes(awakenings);
  const slept = activeNightSleepMinutesUntil(startedAt, now, awakenings);
  const at = new Date(startedAt.getTime() + (threshold + completedAwake) * 60000);
  return { startedAt, goal, threshold, slept, at };
}

function activeNightSleepAssessment(sleptMinutes) {
  const goal = sleepGoalsForAge(currentBabyAgeMonths()).night;
  const threshold = goal + NIGHT_SLEEP_ALERT_GRACE_MINUTES;
  return {
    goal,
    threshold,
    exceeded: sleptMinutes >= threshold,
    excess: Math.max(0, sleptMinutes - goal)
  };
}

function activeNightSleepAlertBody(plan) {
  const notifiedSleep = Math.max(plan.slept, plan.threshold);
  return `${babyDisplayName()} já está há ${formatRingDuration(notifiedSleep)} dormindo. Passou ${formatDuration(Math.max(0, notifiedSleep - plan.goal))} da meta. Se está saudável, ganha peso e não há orientação para acordar para mamar, em geral pode acordar sozinha; siga o pediatra se houver orientação diferente.`;
}

function scheduleActiveNapNotifications() {
  if (!canNotify() || !state.activeNapStart) return;
  clearNotificationTimers();
  const started = new Date(state.activeNapStart).getTime();
  if (!Number.isFinite(started)) return;

  const elapsedMinutes = Math.floor((Date.now() - started) / 60000);
  const pumpingReminder = nextPumpingReminder(new Date());
  const medicationReminders = upcomingMedicationReminders();
  medicationReminders.forEach(scheduleMedicationReminder);
  const activeReminders = [
    { minute: 30, body: "Soneca há 30 minutos. Observe se vai emendar o próximo ciclo.", tag: "soneca-ativa-30" },
    { minute: 45, body: "Soneca há 45 minutos. Muitos bebês mudam de ciclo nessa faixa.", tag: "soneca-ativa-45" },
    { minute: 90, body: "Soneca há 1h30. Vale observar a rotina do resto do dia.", tag: "soneca-ativa-90" }
  ];
  activeReminders.forEach(applyFriendlyActiveNapCopy);
  schedulePumpingReminder(pumpingReminder);
  let nextDelay = null;
  activeReminders.forEach((item) => {
    const delay = started + item.minute * 60000 - Date.now();
    if (delay > 0) {
      nextDelay = nextDelay === null ? delay : Math.min(nextDelay, delay);
      notificationTimers.push(setTimeout(() => {
        markActiveNapNoticeSent(item.tag);
        notify("Soneca em andamento ☁️", item.body, item.tag);
      }, delay));
      return;
    }

    if (elapsedMinutes >= item.minute && elapsedMinutes <= item.minute + 10 && !wasActiveNapNoticeSent(item.tag)) {
      markActiveNapNoticeSent(item.tag);
      notify("Soneca em andamento ☁️", item.body, item.tag);
    }
  });
  const remoteReminders = activeReminders.map((item) => ({
    at: new Date(started + item.minute * 60000).toISOString(),
    title: "Soneca em andamento ☁️",
    body: item.body,
    tag: item.tag
  }));
  if (pumpingReminder) {
    remoteReminders.push({
      at: pumpingReminder.absoluteAt,
      title: pumpingReminder.title,
      body: pumpingReminder.body,
      tag: pumpingReminder.tag
    });
  }
  remoteReminders.push(...medicationReminders);
  syncRemoteNotificationScheduleAbsolute(remoteReminders);
  updateNotificationHelp(nextDelay === null
    ? "Os marcos de acompanhamento desta soneca já passaram."
    : `Próximo lembrete desta soneca previsto em ${formatDuration(nextDelay / 60000)}.`
  );
}

function upcomingMedicationReminders() {
  const now = new Date();
  const reminders = [];
  const routineMinutes = medicationRoutineMinutes();
  (state.medicationPlans || []).forEach((plan) => {
    for (let offset = 0; offset < 7; offset += 1) {
      const dayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      const day = dateInputValue(dayDate);
      if (state.medicationDoses.some((dose) => dose.id === Medications.doseId(plan.id, day))) continue;
      const futureRoutineMinutes = offset && plan.scheduleType === "routine"
        ? safeTimeToMinutes(state.bedtime, 19 * 60 + 30) - EVENING_ROUTINE_MINUTES
        : routineMinutes;
      const scheduled = Medications.scheduledAt(plan, day, futureRoutineMinutes);
      if (!scheduled) continue;
      const at = new Date(scheduled);
      if (at.getTime() <= now.getTime() + 5000) continue;
      reminders.push({
        id: `soneca-medicamento-${plan.id}-${day}`,
        at: at.toISOString(),
        absoluteAt: at.toISOString(),
        title: `Lembrete: ${plan.name}`,
        body: `Horário cadastrado para ${plan.name}${plan.amount ? ` (${plan.amount})` : ""}. Registre no Soneca somente após administrar, conforme orientação recebida.`,
        tag: `soneca-medicamento-${plan.id}-${day}`
      });
    }
  });
  return reminders;
}

function scheduleMedicationReminder(reminder) {
  const delay = new Date(reminder.at).getTime() - Date.now();
  if (delay <= 0 || delay > 18 * 3600000) return;
  notificationTimers.push(setTimeout(() => {
    const day = reminder.tag.slice(-10);
    const planId = reminder.tag.slice("soneca-medicamento-".length, -11);
    if (!state.medicationPlans.some((plan) => plan.id === planId && Medications.activeOn(plan, day))) return;
    if (state.medicationDoses.some((dose) => dose.id === Medications.doseId(planId, day))) return;
    notify(reminder.title, reminder.body, reminder.tag);
  }, delay));
}

function applyFriendlyActiveNapCopy(reminder) {
  const name = babyDisplayName();
  const copies = {
    "soneca-ativa-30": `${name} est\u00e1 dormindo h\u00e1 30min ☁️ Observe se ela emenda outro ciclo.`,
    "soneca-ativa-45": `${name} chegou em 45min de soneca ✨ Essa faixa costuma ser transi\u00e7\u00e3o de ciclo.`,
    "soneca-ativa-90": `${name} dormiu 1h30. Boa soneca; vale observar o impacto no sono noturno 💞`
  };
  reminder.body = copies[reminder.tag] || reminder.body;
}

function tummyTimeSuggestionReminders(prediction, now = nowMinutes()) {
  if (state.activeNapStart || state.activeNightStart) return [];
  return tummyTimeSuggestionMinutes()
    .filter((minutes) => {
      const delay = minutesUntilToday(minutes, now);
      return (Number.isFinite(delay) && delay <= 4 * 60) || isClockMinuteBetween(now, minutes, normalizeDayMinutes(minutes + 20));
    })
    .slice(0, 2)
    .map((minutes, index) => ({
      at: minutes,
      title: "Bom momento para tummy time",
      body: tummyTimeReminderBody(minutes, prediction),
      tag: `soneca-tummy-${index + 1}`,
      catchUpUntil: normalizeDayMinutes(minutes + 20)
    }));
}

function tummyTimeReminderBody(minutes, prediction) {
  const nextWindow = prediction ? minutesUntilToday(prediction.start, minutes) : NaN;
  const distanceText = Number.isFinite(nextWindow)
    ? `Ainda faltam cerca de ${formatDuration(nextWindow)} para a janela de sono.`
    : "Nao parece estar perto de uma janela de sono agora.";
  return `Se ${babyDisplayName()} estiver acordada e calma, vale tentar 5-15min. ${distanceText}`;
}

function applyFriendlyReminderCopy(reminder, prediction, night) {
  const name = babyDisplayName();
  const copies = {
    "soneca-janela-chegando": {
      title: "Janela do sono se aproximando… ☁️",
      body: `Faltam 15min para abrir. A janela vai at\u00e9 ${minutesToTime(prediction.end)} 🫩`
    },
    "soneca-janela-aberta": {
      title: "Janela de soneca aberta ☁️",
      body: `Janela aberta agora. Tempo at\u00e9 o fim: ${formatDuration(minutesBetweenClock(prediction.start, prediction.end))} 🫩`
    },
    "soneca-alvo": {
      title: "Sono chegando por aqui ✨",
      body: `${name} est\u00e1 perto do alvo da soneca. Observe os sinais.`
    },
    "soneca-noite-chegando": {
      title: "Rotina noturna chegando 🌙",
      body: `${name} pode estar pronta para desacelerar. Rotina ${minutesToTime(night.start)}, sono perto de ${minutesToTime(night.sleepTime)} 💞`
    },
    "soneca-noite": {
      title: "Rotina calma agora 🌙",
      body: `Bom momento para banho, mama e pouca luz. Se ${name} dormir, toque em Hora de dormir 💞`
    },
    "soneca-tummy-1": {
      title: "Tummy time agora? ✨",
      body: reminder.body
    },
    "soneca-tummy-2": {
      title: "Outro bom momento para brincar ✨",
      body: reminder.body
    }
  };
  Object.assign(reminder, copies[reminder.tag] || {});
}

function scheduleReminder(reminder, now = nowMinutes()) {
  const noticeId = `${new Date().toDateString()}|${predictionNoticeCycle()}|${reminder.tag}`;
  let sent = {};
  try { sent = JSON.parse(localStorage.getItem(ADAPTIVE_NOTICE_KEY) || "{}") || {}; } catch { sent = {}; }
  const sendOnce = () => {
    if (state.activeNapStart || state.activeNightStart || sent[noticeId]) return;
    sent[noticeId] = Date.now();
    localStorage.setItem(ADAPTIVE_NOTICE_KEY, JSON.stringify(Object.fromEntries(Object.entries(sent).filter(([, time]) => Date.now() - time < 3 * 86400000))));
    notify(reminder.title, reminder.body, reminder.tag);
  };
  if (reminder.catchUpUntil && isClockMinuteBetween(now, reminder.at, reminder.catchUpUntil)) {
    sendOnce();
    return;
  }

  const delayMinutes = reminder.absoluteAt
    ? (new Date(reminder.absoluteAt).getTime() - Date.now()) / 60000
    : minutesUntilPlannedTime(reminder.at, now);
  if (!Number.isFinite(delayMinutes)) return;

  if (delayMinutes <= 0 || delayMinutes > 18 * 60) return;
  notificationTimers.push(setTimeout(() => {
    sendOnce();
  }, delayMinutes * 60000));
}

function predictionNoticeCycle() {
  return state.naps[0]?.id || state.nights[0]?.id || state.dayStart;
}

function nextUpcomingReminder(reminders, now = nowMinutes()) {
  return reminders
    .map((reminder) => {
      if (reminder.absoluteAt) {
        const date = new Date(reminder.absoluteAt);
        return { ...reminder, at: date.getHours() * 60 + date.getMinutes(), delay: (date.getTime() - Date.now()) / 60000 };
      }
      return { ...reminder, delay: minutesUntilPlannedTime(reminder.at, now) };
    })
    .filter((reminder) => Number.isFinite(reminder.delay) && reminder.delay > 0 && reminder.delay <= 18 * 60)
    .sort((a, b) => a.delay - b.delay)[0] || null;
}

function minutesUntilReminder(targetMinutes, now = nowMinutes()) {
  if (!Number.isFinite(Number(targetMinutes))) return NaN;
  let diff = normalizeDayMinutes(targetMinutes) - normalizeDayMinutes(now);
  if (diff <= 0) diff += 24 * 60;
  return diff;
}

function minutesUntilToday(targetMinutes, now = nowMinutes()) {
  if (!Number.isFinite(Number(targetMinutes))) return NaN;
  const diff = normalizeDayMinutes(targetMinutes) - normalizeDayMinutes(now);
  return diff > 0 ? diff : NaN;
}

function minutesUntilPlannedTime(targetMinutes, now = nowMinutes()) {
  if (!Number.isFinite(Number(targetMinutes))) return NaN;
  if (targetMinutes < 24 * 60) return minutesUntilToday(targetMinutes, now);
  const current = now < 12 * 60 ? now + 24 * 60 : now;
  const diff = targetMinutes - current;
  return diff > 0 ? diff : NaN;
}

function minutesUntilTodayOrNow(targetMinutes, now = nowMinutes()) {
  if (!Number.isFinite(Number(targetMinutes))) return NaN;
  return Math.max(0, normalizeDayMinutes(targetMinutes) - normalizeDayMinutes(now));
}

function isClockMinuteBetween(value, start, end) {
  const current = normalizeDayMinutes(value);
  start = normalizeDayMinutes(start);
  end = normalizeDayMinutes(end);
  if (start <= end) return current >= start && current < end;
  return current >= start || current < end;
}

function clearNotificationTimers() {
  notificationTimers.forEach((timer) => clearTimeout(timer));
  notificationTimers = [];
}

function activeNapNoticeKey(tag) {
  return `${state.activeNapStart || "sem-soneca"}:${tag}`;
}

function loadActiveNapNotices() {
  try {
    return JSON.parse(localStorage.getItem(ACTIVE_NAP_NOTICE_KEY)) || {};
  } catch {
    return {};
  }
}

function wasActiveNapNoticeSent(tag) {
  const notices = loadActiveNapNotices();
  return Boolean(notices[activeNapNoticeKey(tag)]);
}

function markActiveNapNoticeSent(tag) {
  const notices = loadActiveNapNotices();
  notices[activeNapNoticeKey(tag)] = new Date().toISOString();
  localStorage.setItem(ACTIVE_NAP_NOTICE_KEY, JSON.stringify(notices));
}

function activeNightNoticeKey(tag) {
  return `${state.activeNightId || state.activeNightStart || "sem-noite"}:${tag}`;
}

function loadActiveNightNotices() {
  try {
    return JSON.parse(localStorage.getItem(ACTIVE_NIGHT_NOTICE_KEY)) || {};
  } catch {
    return {};
  }
}

function wasActiveNightNoticeSent(tag) {
  return Boolean(loadActiveNightNotices()[activeNightNoticeKey(tag)]);
}

function markActiveNightNoticeSent(tag) {
  const notices = loadActiveNightNotices();
  notices[activeNightNoticeKey(tag)] = new Date().toISOString();
  localStorage.setItem(ACTIVE_NIGHT_NOTICE_KEY, JSON.stringify(notices));
}

function notify(title, body, tag = "soneca-alerta") {
  if (!canNotify()) return;
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.showNotification(title, {
        body,
        icon: "icon.svg",
        badge: "icon.svg",
        tag
      });
    }).catch(() => new Notification(title, { body, icon: "icon.svg", tag }));
    return;
  }
  new Notification(title, { body, icon: "icon.svg", tag });
}

function updateNotificationState(label) {
  const permission = "Notification" in window ? Notification.permission : "unsupported";
  const labels = {
    granted: backgroundPushReady ? "Avisos em 2º plano" : "Só com app aberto",
    denied: "Avisos bloqueados",
    default: "Avisos desligados",
    unsupported: "Sem suporte"
  };
  const status = label || labels[permission] || "Avisos desligados";
  els.notificationState.textContent = status;
  if (els.notificationHelpStatus) els.notificationHelpStatus.textContent = status;
  if (els.requestNotifications) {
    els.requestNotifications.hidden = permission === "unsupported" || (permission === "granted" && backgroundPushReady);
    els.requestNotifications.textContent = permission === "granted"
      ? "Tentar ativar em 2º plano"
      : permission === "denied" ? "Ver como liberar avisos" : "Ativar avisos";
  }
}

function setHint(message) {
  els.activeNapHint.textContent = message;
}

function showActionLoading(title = "Conferindo rotina", text = "Consultando a planilha antes de continuar...") {
  if (isInitialLoading) return;
  if (els.appLoadingTitle) els.appLoadingTitle.textContent = title;
  if (els.appLoadingText) els.appLoadingText.textContent = text;
  document.body.classList.add("is-action-loading");
}

function hideActionLoading() {
  if (isInitialLoading) return;
  document.body.classList.remove("is-action-loading");
  if (els.appLoadingTitle) els.appLoadingTitle.textContent = "Carregando rotina";
  if (els.appLoadingText) els.appLoadingText.textContent = "Buscando sonecas, mamadas e timer ativo...";
}

function updateNotificationHelp(message) {
  if (els.notificationHelpText) els.notificationHelpText.textContent = message;
}

function notificationEnvironment() {
  return {
    secure: window.isSecureContext || location.hostname === "localhost" || location.hostname === "127.0.0.1",
    installed: window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true
  };
}

function isAppleMobile() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

async function ensureServiceWorkerReady() {
  if (!("serviceWorker" in navigator)) return null;
  const registration = await registerServiceWorker();
  return navigator.serviceWorker.ready.then(() => registration);
}

async function restoreBackgroundPush() {
  if (!canNotify() || !("PushManager" in window) || !("serviceWorker" in navigator)) return;
  const result = await subscribeToPushIfConfigured(false);
  backgroundPushReady = result.ok;
  updateNotificationState();
  if (result.ok) scheduleCurrentNotifications();
  else updateNotificationHelp(result.message);
}

async function subscribeToPushIfConfigured(allowNewSubscription = true) {
  try {
    const keyResponse = await fetch(PUSH_PUBLIC_KEY_ENDPOINT, { cache: "no-store" });
    const keyResult = await keyResponse.json();
    if (!keyResponse.ok || !keyResult.ok || !keyResult.publicKey) {
      return {
        ok: false,
        message: `${keyResult.error || "Servidor de push remoto indisponível."} Sem o servidor de push, os avisos não chegam com o app fechado.`
      };
    }

    const registration = await ensureServiceWorkerReady();
    if (!registration?.pushManager) return { ok: false, message: "Este aparelho não oferece push em segundo plano." };
    let subscription = await registration.pushManager.getSubscription();
    if (subscription && !subscriptionUsesKey(subscription, keyResult.publicKey)) {
      if (!allowNewSubscription) return { ok: false, message: "A assinatura de avisos mudou. Toque em Ativar avisos para renová-la." };
      await subscription.unsubscribe();
      subscription = null;
    }
    if (!subscription) {
      if (!allowNewSubscription) return { ok: false, message: "Toque em Ativar avisos para permitir notificações com o app fechado." };
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(keyResult.publicKey)
      });
    }

    const response = await fetch(PUSH_SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subscription })
    });

    const result = await response.json();
    if (!response.ok || !result.ok) return { ok: false, message: "O servidor não aceitou o push. Os avisos só funcionam enquanto o app estiver aberto." };

    return { ok: true, message: "Push remoto ativado. O servidor vai enviar os próximos avisos mesmo se o app sair de cena." };
  } catch (error) {
    return { ok: false, message: "Push remoto indisponível agora. Confira se o servidor da Soneca está ligado e se a URL abre pelo Funnel." };
  }
}

async function syncRemoteNotificationSchedule(reminders, now = nowMinutes()) {
  const scheduled = reminders
    .map((reminder) => ({
      id: reminder.tag,
      at: reminder.absoluteAt || dateForClockMinuteToday(reminder.at).toISOString(),
      title: reminder.title,
      body: reminder.body,
      tag: reminder.tag
    }))
    .filter((reminder) => new Date(reminder.at).getTime() > Date.now() + 5000);
  await syncRemoteNotificationScheduleAbsolute(scheduled);
}

async function syncRemoteNotificationScheduleAbsolute(reminders) {
  if (!canNotify() || !("serviceWorker" in navigator) || !("PushManager" in window)) return false;
  const scheduled = reminders.slice();
  remoteSchedulePromise = remoteSchedulePromise.catch(() => {}).then(async () => {
    try {
      const registration = await ensureServiceWorkerReady();
      const subscription = await registration?.pushManager?.getSubscription();
      if (!subscription) {
        backgroundPushReady = false;
        updateNotificationState();
        return false;
      }
      const response = await fetch(PUSH_SCHEDULE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription, reminders: scheduled })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Agendamento recusado.");
      backgroundPushReady = true;
      updateNotificationState();
      return true;
    } catch {
      backgroundPushReady = false;
      updateNotificationState();
      updateNotificationHelp("Avisos em segundo plano indisponíveis. Confira o servidor de push; com o app fechado, lembretes locais não são garantidos.");
      return false;
    }
  });
  return remoteSchedulePromise;
}

function dateForClockMinuteToday(targetMinutes) {
  const target = normalizeDayMinutes(targetMinutes);
  const date = new Date();
  date.setHours(Math.floor(target / 60), target % 60, 0, 0);
  return date;
}

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((char) => char.charCodeAt(0)));
}

function subscriptionUsesKey(subscription, publicKey) {
  const currentKey = subscription?.options?.applicationServerKey;
  if (!currentKey) return true;
  return uint8ArrayToUrlBase64(new Uint8Array(currentKey)) === publicKey;
}

function uint8ArrayToUrlBase64(bytes) {
  let raw = "";
  bytes.forEach((byte) => {
    raw += String.fromCharCode(byte);
  });
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function wakeWindowForAge(age) {
  return wakeWindows.find((row) => age >= row.minAge && age <= row.maxAge) || wakeWindows[wakeWindows.length - 1];
}

function expectedDailySleep(age) {
  if (age <= 3) return { min: 14, max: 17 };
  if (age <= 12) return { min: 12, max: 16 };
  if (age <= 24) return { min: 11, max: 14 };
  return { min: 10, max: 13 };
}

function averageRecentWakeWindow(naps) {
  const windows = [];
  const today = napsToday().slice().reverse();
  const firstNapToday = today[0];
  if (firstNapToday) {
    const firstStart = dateToDayMinutes(new Date(firstNapToday.start));
    const dayStart = safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60);
    const firstWindow = firstStart >= dayStart ? firstStart - dayStart : firstStart + 24 * 60 - dayStart;
    if (firstWindow > 30 && firstWindow < 520) windows.push(firstWindow);
  }

  for (let i = 0; i < naps.length - 1; i += 1) {
    const newerStart = new Date(naps[i].start);
    const olderEnd = new Date(naps[i + 1].end);
    const minutes = Math.round((newerStart - olderEnd) / 60000);
    if (minutes > 30 && minutes < 520) windows.push(minutes);
  }
  if (!windows.length) return null;
  return Math.round(windows.reduce((sum, value) => sum + value, 0) / windows.length);
}

function customWakeWindowProfile(baseProfile, today = napsToday()) {
  const nextIndex = today.length + (state.activeNapStart ? 1 : 0) + 1;
  const samples = wakeWindowSamplesByNapIndex(nextIndex);
  if (!samples.length) return { ...baseProfile, custom: false, samples: 0 };

  const weights = samples.map((_, index) => 0.72 ** index);
  const weightedAverage = Math.round(samples.reduce((sum, value, index) => sum + value * weights[index], 0) /
    weights.reduce((sum, weight) => sum + weight, 0));
  const confidence = Math.min(1, samples.length / 3);
  const target = Math.round(baseProfile.target * (1 - confidence) + weightedAverage * confidence);
  const sorted = samples.slice().sort((a, b) => a - b);
  const recentUpper = sorted[Math.ceil(sorted.length * 0.75) - 1];
  return {
    ...baseProfile,
    min: clamp(target - 25, Math.max(30, baseProfile.min - 25), baseProfile.max + 30),
    target: clamp(target, Math.max(35, baseProfile.min - 20), baseProfile.max + 40),
    max: clamp(Math.max(target + 35, recentUpper + 15), baseProfile.min, baseProfile.max + 60),
    recentUpper,
    custom: true,
    samples: samples.length
  };
}

function wakeWindowSamplesByNapIndex(napIndex) {
  const byDay = new Map();
  state.naps.forEach((nap) => {
    const start = new Date(nap.start);
    const end = new Date(nap.end);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return;
    const key = recordDateInputValue(nap);
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(nap);
  });

  const samples = [];
  byDay.forEach((naps) => {
    const ordered = naps.slice().sort((a, b) => new Date(a.start) - new Date(b.start));
    const nap = ordered[napIndex - 1];
    if (!nap) return;
    const startedAt = new Date(nap.start).getTime();
    if (startedAt < Date.now() - 14 * 24 * 60 * 60 * 1000) return;
    let windowMinutes = null;
    if (napIndex === 1) {
      const dayStart = safeTimeToMinutes(nap.dayStart || state.dayStart || DEFAULT_DAY_START, 7 * 60);
      const startMinutes = dateToDayMinutes(new Date(nap.start));
      windowMinutes = minutesBetweenClock(dayStart, startMinutes);
    } else {
      const previous = ordered[napIndex - 2];
      if (!previous) return;
      windowMinutes = Math.round((new Date(nap.start) - new Date(previous.end)) / 60000);
    }
    if (windowMinutes >= 35 && windowMinutes <= 360) samples.push({ minutes: windowMinutes, startedAt });
  });

  return samples.sort((a, b) => b.startedAt - a.startedAt).slice(0, 7).map((sample) => sample.minutes);
}

function sleepInLast24Hours() {
  return clamp(dayNapSleepMinutes() + latestNightSleepMinutes(), 0, 24 * 60);
}

function dayNapSleepMinutes() {
  return napsInCurrentDay().reduce((sum, nap) => sum + safeDuration(nap), 0);
}

function nightSleepInLast24Hours() {
  return latestNightSleepMinutes();
}

function latestNightSleepMinutes() {
  const latestNight = latestNightRecord();
  return latestNight ? nightDuration(latestNight) : 0;
}

function latestNightRecord() {
  return state.nights
    .filter((night) => {
      const start = new Date(night.start).getTime();
      const end = new Date(night.end).getTime();
      return Number.isFinite(start) && Number.isFinite(end) && end > start;
    })
    .sort((a, b) => new Date(b.end) - new Date(a.end))[0] || null;
}

function sleepGoalsForAge(age) {
  if (age <= 4) return { day: 4 * 60, night: 11 * 60 };
  if (age <= 8) return { day: 3.5 * 60, night: 11 * 60 };
  if (age <= 12) return { day: 3 * 60, night: 11 * 60 };
  if (age <= 24) return { day: 2 * 60, night: 11 * 60 };
  return { day: 90, night: 10.5 * 60 };
}

function goalStatus(value, target) {
  return value >= target * 0.92 ? "✔" : "•";
}

function assistantSuggestion(prediction, daySleep, nightSleep, goals) {
  const today = napsToday();
  const lastNap = today[0];
  const napCount = today.length;
  const planned = plannedNapCount();
  const lastFeeding = latestPastFeeding();
  const feedingAge = lastFeeding ? formatFeedingAge(lastFeeding) : "";

  if (state.activeNapStart) {
    const startedAt = new Date(state.activeNapStart);
    const elapsed = Number.isNaN(startedAt.getTime())
      ? 0
      : Math.max(0, Math.floor((Date.now() - startedAt.getTime()) / 60000));
    const nightPlan = activeNapNightProtectionPlan(startedAt);
    const goal = nightPlan?.goal || activeNapGoalMinutes();
    const remaining = Math.max(0, goal - elapsed);
    if (nightPlan) {
      return activeLastNapAssistantText(nightPlan, elapsed, remaining);
    }
    return remaining
      ? `Soneca em andamento: ${babyDisplayName()} esta dormindo ha ${formatRingDuration(elapsed)}. Meta atual ${formatDuration(goal)}, faltam ${formatDuration(remaining)}.`
      : `Soneca em andamento: ${babyDisplayName()} esta dormindo ha ${formatRingDuration(elapsed)} e ja atingiu a meta de ${formatDuration(goal)}.`;
  }

  if (state.activeNightStart && state.activeNightAwakeStart) {
    const awakeStart = new Date(state.activeNightAwakeStart);
    const awakeMinutes = Number.isNaN(awakeStart.getTime()) ? 0 : Math.max(0, Math.floor((Date.now() - awakeStart.getTime()) / 60000));
    const nightStart = new Date(state.activeNightStart);
    const slept = activeNightSleepMinutesUntil(nightStart, new Date(), activeNightAwakeningsUntil(new Date()));
    return `${babyDisplayName()} acordou na madrugada. Acordada h\u00e1 ${formatRingDuration(awakeMinutes)}; sono efetivo nesta noite: ${formatRingDuration(slept)}. Você pode registrar um despertar anterior sem interromper este timer.`;
  }

  if (state.activeNightStart) {
    const awakeMinutes = totalAwakeMinutes(state.activeNightAwakenings || []);
    const startedAt = new Date(state.activeNightStart);
    const current = new Date();
    const slept = Number.isNaN(startedAt.getTime())
      ? 0
      : activeNightSleepMinutesUntil(startedAt, current, activeNightAwakeningsUntil(current));
    const assessment = activeNightSleepAssessment(slept);
    if (assessment.exceeded) {
      return `${babyDisplayName()} já está há ${formatRingDuration(slept)} dormindo e passou ${formatDuration(assessment.excess)} da meta noturna de ${formatDuration(assessment.goal)}. Se está saudável, ganha peso e não há orientação para acordar para mamar, em geral pode deixá-la acordar sozinha. Acorde ou procure orientação se o pediatra recomendou, houver dificuldade de ganho de peso, alimentação insuficiente ou algo diferente do habitual.`;
    }
    return awakeMinutes
      ? `Sono noturno em curso. Ela j\u00e1 ficou acordada ${formatRingDuration(awakeMinutes)} nesta noite. Sem c\u00e1lculo de soneca at\u00e9 encerrar a noite.`
      : "Sono noturno em curso. Acompanhe apenas a noite at\u00e9 ela acordar de manh\u00e3.";
  }

  if (nightRoutineIsActive()) {
    const night = calculateNightSuggestion(prediction);
    return `Rotina noturna iniciada às ${timeLabel(new Date(state.nightRoutineStartedAt))}. Não vou sugerir novas sonecas. Mantenha luz baixa e atividades calmas para tentar dormir perto de ${minutesToTime(night.sleepTime)}.`;
  }

  const night = calculateNightSuggestion(prediction);
  const rescueNap = lateRescueNapPlan(prediction, night, today);
  if (rescueNap) {
    return `Ainda cabe uma soneca curta por volta de ${minutesToTime(rescueNap.start)}. Limite a cerca de ${formatDuration(rescueNap.duration)} e tente encerrar até ${minutesToTime(rescueNap.end)} para preservar o sono noturno perto de ${minutesToTime(rescueNap.recommendedSleep)}.`;
  }

  if (shouldKeepLateNapVisible(prediction, today, night)) {
    return `O horário estimado da ${ordinalFeminine(today.length + 1)} soneca passou, mas a noite ainda está distante. Observe os sinais de sono; a próxima previsão será recalculada quando ${babyDisplayName()} acordar.`;
  }

  if (!shouldSuggestNapBeforeNight(prediction, today)) {
    const delay = minutesUntilNightRoutine(night);
    return delay > 0
      ? `Não cabe outra soneca com transição segura antes da noite. Observe sinais perto de ${minutesToTime(night.observeStart)}, inicie a rotina entre ${minutesToTime(night.start)} e ${minutesToTime(night.routineEnd)} e espere sono entre ${minutesToTime(night.sleepStart)} e ${minutesToTime(night.sleepEnd)}.`
      : `Não sugiro outra soneca agora. Inicie ou mantenha a rotina noturna; o sono é provável entre ${minutesToTime(night.sleepStart)} e ${minutesToTime(night.sleepEnd)}.`;
  }

  const recoveryInsight = nightRecoveryAssistantInsight(daySleep, nightSleep, goals, prediction, today);
  if (recoveryInsight) return recoveryInsight;

  const eveningDelayInsight = eveningSleepDelayInsight(prediction, today);
  if (eveningDelayInsight) return eveningDelayInsight;

  const patternInsight = assistantPatternInsight();
  if (patternInsight) return patternInsight;

  if (napCount >= planned) {
    const night = calculateNightSuggestion(prediction);
    if (shouldSuggestNapBeforeNight(prediction, today)) {
      return `${napCount} soneca${napCount === 1 ? "" : "s"} registrada${napCount === 1 ? "" : "s"} de ${planned} prevista${planned === 1 ? "" : "s"}, mas ainda cabe uma soneca extra antes da noite. Próxima janela provável entre ${minutesToTime(prediction.start)} e ${minutesToTime(prediction.end)}.`;
    }
    return `${napCount} soneca${napCount === 1 ? "" : "s"} registrada${napCount === 1 ? "" : "s"} de ${planned} prevista${planned === 1 ? "" : "s"}. Agora acompanhe sinais para iniciar a rotina noturna por volta de ${minutesToTime(night.start)} e tentar dormir perto de ${minutesToTime(night.sleepTime)}.`;
  }

  if (prediction.profile?.custom) {
    return `Pelo hist\u00f3rico da ${babyDisplayName()}, a ${ordinalFeminine(napCount + 1)} soneca costuma acontecer entre ${formatDuration(prediction.minWindow)} e ${formatDuration(prediction.maxWindow)} depois que ela acorda. Baseado em ${prediction.profile.samples} registro${prediction.profile.samples === 1 ? "" : "s"} parecido${prediction.profile.samples === 1 ? "" : "s"}.`;
  }

  if (lastNap && safeDuration(lastNap) < 35) {
    return `A \u00faltima soneca foi curta (${safeDuration(lastNap)} min). A pr\u00f3xima janela pode precisar ser mais curta; observe bocejos, olhar parado e irrita\u00e7\u00e3o.`;
  }

  if (lastNap && safeDuration(lastNap) >= 90) {
    return `Boa soneca de ${formatDuration(safeDuration(lastNap))}. Ela pode sustentar um pouco melhor at\u00e9 a pr\u00f3xima janela, mantendo a previs\u00e3o atual.`;
  }

  if (lastFeeding && feedingAge && minutesSinceDate(lastFeeding.at) >= 150) {
    return `A \u00faltima mamada foi h\u00e1 ${feedingAge}. Se ela mostrar fome junto com sono, vale alimentar antes de tentar a soneca.`;
  }

  if (lastNap && safeDuration(lastNap) < 35) {
    return `Sugestão: como a última soneca foi curta (${safeDuration(lastNap)} min), tente encurtar a próxima janela de vigília em 15 minutos.`;
  }

  if (nightSleep > 0 && nightSleep < goals.night - 60) {
    return `Ela dormiu apenas ${formatDuration(nightSleep)} à noite. Hoje pode precisar de uma soneca extra ou janela de vigília menor.`;
  }

  if (daySleep < goals.day * 0.65 && nowMinutes() > 15 * 60) {
    return "O sono diurno está abaixo da meta. Observe sinais de cansaço e antecipe a próxima soneca se necessário.";
  }

  if (nowMinutes() > prediction.target) {
    return "A janela provável já abriu. Observe sinais de sono antes de alongar mais a vigília.";
  }

  return "Rotina dentro do esperado até agora. Mantenha a próxima janela conforme o alvo calculado.";
}

function nightRecoveryAssistantInsight(daySleep, nightSleep, goals, prediction, today) {
  if (!nightSleep || !goals?.night || !goals?.day) return "";
  const nightDeficit = goals.night - nightSleep;
  const awakeAtNight = latestNightAwakeMinutes();
  if (nightDeficit <= 0) {
    if (awakeAtNight < 30) return "";
    return `A noite anterior atingiu a meta em sono liquido: ${formatDuration(nightSleep)} de ${formatDuration(goals.night)}. Ela ficou ${formatDuration(awakeAtNight)} acordada na madrugada, entao a noite foi mais fragmentada, mas nao vou reduzir automaticamente a primeira janela. Mantenha a janela normal e ajuste so se ela mostrar sono antes.`;
  }
  if (nightDeficit < 45 && awakeAtNight < 30) return "";

  const dayTarget = SleepCalculations.recoveryAdjustedDayTarget(
    goals.day,
    goals.night,
    nightSleep,
    awakeAtNight
  );
  const remainingDaySleep = Math.max(0, dayTarget - daySleep);
  const nextNapName = ordinalFeminine(today.length + 1);
  const awakePart = awakeAtNight >= 30 ? ` e ficou acordada ${formatDuration(awakeAtNight)} na madrugada` : "";
  const cycleHelp = remainingDaySleep > 0
    ? `Hoje tente buscar mais ${formatDuration(remainingDaySleep)} de sono diurno. Se a ${nextNapName} soneca parar perto de 30-40min, vale ajudar a emendar ciclo.`
    : "O sono diurno ja compensou boa parte da noite; mantenha a proxima janela sem alongar demais.";

  return `A noite anterior ficou abaixo do ideal: ${formatDuration(nightSleep)} de ${formatDuration(goals.night)}${awakePart}. ${cycleHelp} Janela atual: ${minutesToTime(prediction.start)} - ${minutesToTime(prediction.end)}.`;
}

function eveningSleepDelayInsight(prediction, today = napsToday()) {
  const lastNap = today[0];
  if (!lastNap || state.activeNapStart || state.activeNightStart) return "";
  const night = calculateNightSuggestion(prediction);
  const delay = minutesBetweenClock(night.desiredSleepTime, night.sleepTime);
  if (delay < 25 || delay > 4 * 60) return "";

  const endedAt = new Date(lastNap.end);
  const endedLabel = Number.isNaN(endedAt.getTime()) ? "" : timeLabel(endedAt);
  const napDuration = safeDuration(lastNap);
  const longNapText = napDuration >= 70 ? ` e a soneca durou ${formatDuration(napDuration)}` : "";
  return `A última soneca terminou ${endedLabel || "mais tarde"}${longNapText}. Para ter pressão de sono suficiente, o sono pode funcionar melhor perto de ${minutesToTime(night.sleepTime)} em vez de ${minutesToTime(night.desiredSleepTime)}. Faça uma rotina calma antes disso, mas sem forçar dormir se ela ainda estiver alerta.`;
}

function latestNightAwakeMinutes() {
  const latestNight = state.nights[0];
  if (!latestNight) return 0;
  return Number(latestNight.awakeDuration || totalAwakeMinutes(latestNight.awakenings || [])) || 0;
}

function assistantPatternInsight() {
  const naps = state.naps
    .filter((nap) => !Number.isNaN(new Date(nap.start).getTime()) && !Number.isNaN(new Date(nap.end).getTime()))
    .slice()
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const daysWithNaps = new Set(naps.map((nap) => recordDateInputValue(nap)).filter(Boolean));
  if (daysWithNaps.size < 10) return "";

  return bestNapTimeInsight(naps)
    || lastWindowNightInsight()
    || dayStartNapQualityInsight()
    || "";
}

function bestNapTimeInsight(naps) {
  const buckets = new Map();
  naps.forEach((nap) => {
    const start = new Date(nap.start);
    const bucketStart = Math.floor(start.getHours() / 2) * 2;
    const key = `${String(bucketStart).padStart(2, "0")}h-${String(bucketStart + 2).padStart(2, "0")}h`;
    const entry = sleepDiaryEntry(napIdentity(nap));
    const mood = nap.mood || entry.wakeMood || "";
    const current = buckets.get(key) || { count: 0, total: 0, goodMood: 0 };
    current.count += 1;
    current.total += safeDuration(nap);
    if (["happy", "calm", "good", "bem humorado"].includes(String(mood).toLowerCase())) current.goodMood += 1;
    buckets.set(key, current);
  });

  const ranked = [...buckets.entries()]
    .filter(([, value]) => value.count >= 3)
    .map(([key, value]) => ({
      key,
      ...value,
      average: Math.round(value.total / value.count)
    }))
    .sort((a, b) => (b.average + b.goodMood * 5) - (a.average + a.goodMood * 5));
  const best = ranked[0];
  if (!best || best.average < 35) return "";
  return `${babyDisplayName()} costuma fazer as melhores sonecas entre ${best.key}: media de ${formatDuration(best.average)} em ${best.count} registros.`;
}

function lastWindowNightInsight() {
  const samples = nightWindowSamples();
  if (samples.length < 6) return "";

  const long = samples.filter((sample) => sample.lastWindow > 120);
  const regular = samples.filter((sample) => sample.lastWindow <= 120);
  if (long.length < 3 || regular.length < 3) return "";

  const avgLongWake = average(long.map((sample) => sample.nightWakeCount));
  const avgRegularWake = average(regular.map((sample) => sample.nightWakeCount));
  const avgLongSleep = average(long.map((sample) => sample.nightSleep));
  const avgRegularSleep = average(regular.map((sample) => sample.nightSleep));

  if (avgLongWake > avgRegularWake + 0.5) {
    return `Quando a ultima janela antes da noite passa de 2h, os despertares aumentam (${avgLongWake.toFixed(1).replace(".", ",")} contra ${avgRegularWake.toFixed(1).replace(".", ",")}).`;
  }
  if (avgLongSleep + 45 < avgRegularSleep) {
    return `Quando a ultima janela antes da noite passa de 2h, o sono noturno tende a encurtar cerca de ${formatDuration(avgRegularSleep - avgLongSleep)}.`;
  }
  return "";
}

function dayStartNapQualityInsight() {
  const days = reportDaysFromHistory(21).filter((day) => day.napCount && day.daySleep);
  if (days.length < 7) return "";

  const buckets = new Map();
  days.forEach((day) => {
    const startMinutes = safeTimeToMinutes(day.dayStart || state.dayStart || DEFAULT_DAY_START, 7 * 60);
    const hour = Math.floor(startMinutes / 60);
    const current = buckets.get(hour) || { count: 0, totalSleep: 0 };
    current.count += 1;
    current.totalSleep += day.daySleep;
    buckets.set(hour, current);
  });

  const ranked = [...buckets.entries()]
    .filter(([, value]) => value.count >= 2)
    .map(([hour, value]) => ({
      hour,
      count: value.count,
      average: Math.round(value.totalSleep / value.count)
    }))
    .sort((a, b) => b.average - a.average);
  const best = ranked[0];
  if (!best) return "";
  const other = ranked.slice(1);
  const otherAverage = other.length ? average(other.map((item) => item.average)) : 0;
  if (!otherAverage || best.average < otherAverage + 25) return "";
  return `Quando ela acorda perto de ${String(best.hour).padStart(2, "0")}h, as sonecas rendem mais: media de ${formatDuration(best.average)} no dia.`;
}

function nightWindowSamples() {
  return state.nights
    .map((night) => {
      const nightStart = new Date(night.start);
      const dayKey = dateInputValue(nightStart);
      const naps = state.naps.filter((nap) => recordDateInputValue(nap) === dayKey);
      const lastWindow = lastWakeWindowBeforeNightForDay(dayKey, naps, [night]);
      return {
        lastWindow,
        nightWakeCount: normalizeAwakenings(night.awakenings || []).length,
        nightSleep: nightDuration(night)
      };
    })
    .filter((sample) => sample.lastWindow > 0 && sample.nightSleep > 0);
}

function reportDaysFromHistory(daysBack = 21) {
  const today = new Date();
  const start = addDays(today, -daysBack + 1);
  const days = [];
  for (let index = 0; index < daysBack; index += 1) {
    const date = addDays(start, index);
    const key = dateInputValue(date);
    const naps = state.naps.filter((nap) => recordDateInputValue(nap) === key);
    const daySleep = naps.reduce((sum, nap) => sum + safeDuration(nap), 0);
    days.push({
      key,
      dayStart: naps[0]?.dayStart || state.dayStart,
      napCount: naps.length,
      daySleep
    });
  }
  return days;
}

function average(values) {
  const filtered = values.filter((value) => Number.isFinite(Number(value)));
  return filtered.length ? filtered.reduce((sum, value) => sum + Number(value), 0) / filtered.length : 0;
}

function estimateNightSleepMinutes(bedtime = safeTimeToMinutes(state.bedtime, 19 * 60 + 30), morning = safeTimeToMinutes(state.dayStart || state.lastWake, 7 * 60)) {
  const duration = bedtime <= morning ? morning - bedtime : 24 * 60 - bedtime + morning;
  return clamp(duration, 0, 13 * 60);
}

function napsToday() {
  return napsInCurrentDay();
}

function feedingsToday() {
  const cycleStart = currentCycleStartDate();
  const start = new Date(cycleStart.getTime() - CYCLE_START_GRACE_MINUTES * 60000);
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();

  return state.feedings.filter((feeding) => {
    const fedAt = new Date(feeding.at);
    return !Number.isNaN(fedAt.getTime()) && fedAt >= start && fedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function mealsToday() {
  const cycleStart = currentCycleStartDate();
  const start = new Date(cycleStart.getTime() - CYCLE_START_GRACE_MINUTES * 60000);
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();
  return (state.meals || []).filter((meal) => {
    const eatenAt = new Date(meal.at);
    return !Number.isNaN(eatenAt.getTime()) && eatenAt >= start && eatenAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function pumpingIdentity(record) {
  return String(record?.id || `${record?.at || ""}|${record?.side || "both"}|${record?.amountMl || 0}`);
}

function pumpingsToday() {
  const cycleStart = currentCycleStartDate();
  const start = new Date(cycleStart.getTime() - CYCLE_START_GRACE_MINUTES * 60000);
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();
  return (state.pumpings || []).filter((record) => {
    const savedAt = new Date(record.at);
    return !Number.isNaN(savedAt.getTime()) && savedAt >= start && savedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function feedingsInActiveNight() {
  if (!state.activeNightStart) return [];
  const nightStart = new Date(state.activeNightStart);
  const preNightStart = new Date(nightStart.getTime() - NIGHT_PRE_START_FEEDING_GRACE_MINUTES * 60000);
  const cycleStart = currentCycleStartDate();
  const start = !Number.isNaN(cycleStart.getTime()) && cycleStart > preNightStart ? cycleStart : preNightStart;
  const end = new Date();
  return state.feedings.filter((feeding) => {
    const fedAt = new Date(feeding.at);
    return !Number.isNaN(fedAt.getTime()) && fedAt >= start && fedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function mealsInActiveNight() {
  if (!state.activeNightStart) return [];
  const nightStart = new Date(state.activeNightStart);
  const preNightStart = new Date(nightStart.getTime() - NIGHT_PRE_START_FEEDING_GRACE_MINUTES * 60000);
  const cycleStart = currentCycleStartDate();
  const start = !Number.isNaN(cycleStart.getTime()) && cycleStart > preNightStart ? cycleStart : preNightStart;
  const end = new Date();
  return (state.meals || []).filter((meal) => {
    const eatenAt = new Date(meal.at);
    return !Number.isNaN(eatenAt.getTime()) && eatenAt >= start && eatenAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function pumpingsInActiveNight() {
  if (!state.activeNightStart) return [];
  const start = new Date(state.activeNightStart);
  const end = new Date();
  return (state.pumpings || []).filter((record) => {
    const savedAt = new Date(record.at);
    return !Number.isNaN(savedAt.getTime()) && savedAt >= start && savedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function diapersToday() {
  const cycleStart = currentCycleStartDate();
  const start = new Date(cycleStart.getTime() - CYCLE_START_GRACE_MINUTES * 60000);
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();

  return dedupeDiapers(state.diapers || []).filter((diaper) => {
    const changedAt = new Date(diaper.at);
    return !Number.isNaN(changedAt.getTime()) && changedAt >= start && changedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function tummyTimesToday() {
  const cycleStart = currentCycleStartDate();
  const start = new Date(cycleStart.getTime() - CYCLE_START_GRACE_MINUTES * 60000);
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();

  return dedupeTummyTimes(state.tummyTimes || []).filter((item) => {
    const startedAt = new Date(item.at);
    return !Number.isNaN(startedAt.getTime()) && startedAt >= start && startedAt <= end;
  }).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function diapersInActiveNight() {
  if (!state.activeNightStart) return [];
  const start = new Date(state.activeNightStart);
  const end = new Date();
  return dedupeDiapers(state.diapers || []).filter((diaper) => {
    const changedAt = new Date(diaper.at);
    return !Number.isNaN(changedAt.getTime()) && changedAt >= start && changedAt <= end;
  });
}

function napsInCurrentDay() {
  return operationalDayNaps()
    .sort((a, b) => new Date(b.end || b.start) - new Date(a.end || a.start));
}

function operationalDayNaps() {
  const start = currentCycleStartDate();
  const end = state.activeNightStart ? new Date(state.activeNightStart) : new Date();

  return state.naps.filter((nap) => {
    const napStart = new Date(nap.start);
    return !Number.isNaN(napStart.getTime()) && napStart >= start && napStart <= end;
  });
}

function currentCycleStartDate() {
  const savedStart = new Date(state.cycleStartAt || "");
  if (!Number.isNaN(savedStart.getTime())) return savedStart;

  const now = new Date();
  const startMinutes = safeTimeToMinutes(state.dayStart, 7 * 60);
  const start = new Date(now);
  start.setHours(Math.floor(startMinutes / 60), startMinutes % 60, 0, 0);

  if (now < start) {
    start.setDate(start.getDate() - 1);
  }

  return start;
}

function calendarDayNaps(date = new Date()) {
  const day = date.toDateString();
  return state.naps.filter((nap) => {
    const napStart = new Date(nap.start);
    return !Number.isNaN(napStart.getTime()) && napStart.toDateString() === day;
  });
}

function mergeNapLists(...lists) {
  const byId = new Map();
  lists.flat().forEach((nap) => {
    if (!nap || Number.isNaN(new Date(nap.start).getTime())) return;
    byId.set(napIdentity(nap), nap);
  });
  return Array.from(byId.values())
    .sort((a, b) => new Date(b.end || b.start) - new Date(a.end || a.start));
}

function expectedNapCount(value) {
  if (value === "muitas") return 5;
  const match = String(value).match(/\d+/g);
  if (!match) return 1;
  return Number(match[match.length - 1]);
}

function plannedNapCount() {
  const raw = els?.plannedNapCount?.value || state.plannedNapCount || defaultState.plannedNapCount;
  return clamp(Math.round(Number(raw) || defaultState.plannedNapCount), 1, 8);
}

function hasPlannedNapSlot(today = napsToday()) {
  return today.length + (state.activeNapStart ? 1 : 0) < plannedNapCount();
}

function minutesBetweenClock(start, end) {
  let diff = normalizeDayMinutes(end) - normalizeDayMinutes(start);
  if (diff < 0) diff += 24 * 60;
  return diff;
}

function clockDistance(a, b) {
  const diff = Math.abs(normalizeDayMinutes(a) - normalizeDayMinutes(b));
  return Math.min(diff, 24 * 60 - diff);
}

function clockRangesOverlap(startA, endA, startB, endB) {
  const aStart = normalizeDayMinutes(startA);
  const aEnd = normalizeDayMinutes(endA);
  const bStart = normalizeDayMinutes(startB);
  const bEnd = normalizeDayMinutes(endB);
  if (aEnd < aStart || bEnd < bStart) return false;
  return aStart <= bEnd && bStart <= aEnd;
}

function clampClockWithinDay(value, max) {
  return Math.min(normalizeDayMinutes(value), normalizeDayMinutes(max));
}

function ordinalFeminine(number) {
  const labels = ["primeira", "segunda", "terceira", "quarta", "quinta", "sexta", "sétima", "oitava"];
  return labels[number - 1] || `${number}ª`;
}

function dateToDayMinutes(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function ringMarkerMinute(date) {
  const minutes = dateToDayMinutes(date);
  const deltaBeforeStart = currentRingStartMinutes - minutes;
  if (deltaBeforeStart > 0 && deltaBeforeStart <= CYCLE_START_GRACE_MINUTES) {
    return currentRingStartMinutes;
  }
  return minutes;
}

function nightFeedingMarkerMinute(date, nightStartMinutes) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return NaN;
  const activeNight = new Date(state.activeNightStart || "");
  if (!Number.isNaN(activeNight.getTime()) && date < activeNight) return nightStartMinutes;
  return dateToDayMinutes(date);
}

function arcPath(startMinutes, endMinutes, type) {
  const startProgress = ringProgress(startMinutes);
  let endProgress = ringProgress(endMinutes);
  if (endProgress < startProgress) endProgress = startProgress;

  const visibleEnd = Math.max(startProgress + 0.006, endProgress);
  const startPoint = pointOnRingProgress(startProgress, 92);
  const endPoint = pointOnRingProgress(visibleEnd, 92);
  const largeArc = (visibleEnd - startProgress) * 270 > 180 ? 1 : 0;

  return `<path class="day-ring-segment ${type}" d="M ${startPoint.x} ${startPoint.y} A 92 92 0 ${largeArc} 1 ${endPoint.x} ${endPoint.y}"></path>`;
}

function markerSvg(marker) {
  const point = pointOnCircle(marker.at, marker.trackRadius || 92);
  const icon = markerIconFa(marker.type);
  const markerRadius = 8.4;

  if (marker.type === "next") {
    return `
      <g class="day-marker-group next" transform="translate(${point.x} ${point.y})">
        <title>${marker.index}ª soneca prevista: ${marker.startLabel}–${marker.endLabel}</title>
        <circle class="marker-orb" cx="0" cy="0" r="${markerRadius}"></circle>
        <text class="marker-icon" x="0" y="1" text-anchor="middle">${icon}</text>
        <circle class="next-marker-number-bg" cx="7" cy="-7" r="4.6"></circle>
        <text class="next-marker-number" x="7" y="-7" text-anchor="middle">${marker.index}</text>
      </g>
    `;
  }

  if (marker.type === "medication" || marker.type === "medication-recorded") {
    return `
      <g class="day-marker-group ${marker.type}" ${markerAttributes(marker)} transform="translate(${point.x} ${point.y})">
        <title>${escapeHtml(marker.name)}: ${marker.type === "medication" ? "previsto para" : "registrado às"} ${escapeHtml(marker.time)}</title>
        <circle class="marker-orb" cx="0" cy="0" r="${markerRadius}"></circle>
        <text class="marker-icon" x="0" y="1" text-anchor="middle">${icon}</text>
      </g>
    `;
  }

  if (marker.type === "day-start" || marker.type === "day-end") {
    const timePoint = pointOnCircle(marker.at, 102);
    return `
      <g class="day-marker-group ${marker.type}" ${marker.type === "day-end" ? 'role="button" tabindex="0"' : ""} transform="translate(${point.x} ${point.y})">
        <circle class="marker-orb" cx="0" cy="0" r="${markerRadius}"></circle>
        <text class="marker-icon" x="0" y="1" text-anchor="middle">${icon}</text>
      </g>
      <text class="marker-time ${marker.type}" x="${timePoint.x}" y="${timePoint.y + 9}" text-anchor="middle">${marker.label}</text>
    `;
  }

  return `
    <g class="day-marker-group ${marker.type}" ${markerAttributes(marker)} transform="translate(${point.x} ${point.y})">
      <circle class="marker-orb" cx="0" cy="0" r="${markerRadius}"></circle>
      <text class="marker-icon" x="0" y="1" text-anchor="middle">${icon}</text>
    </g>
  `;
}

function markerAttributes(marker) {
  if (!marker.id) return "";
  if (marker.type === "awake") return "";
  if (marker.type === "medication") {
    return `data-medication-id="${escapeHtml(marker.id)}" data-medication-time="${escapeHtml(marker.time)}" role="button" tabindex="0" aria-label="${escapeHtml(marker.name)} previsto para ${escapeHtml(marker.time)}"`;
  }
  if (marker.type === "medication-recorded") {
    return `data-medication-dose-id="${escapeHtml(marker.id)}" role="button" tabindex="0" aria-label="${escapeHtml(marker.name)} registrado às ${escapeHtml(marker.time)}"`;
  }
  if (marker.type === "feed") {
    return `data-feeding-id="${marker.id}" role="button" tabindex="0"`;
  }
  if (marker.type === "meal") {
    return `data-meal-id="${marker.id}" role="button" tabindex="0"`;
  }
  if (marker.type === "pumping") {
    return `data-pumping-id="${marker.id}" role="button" tabindex="0"`;
  }
  if (marker.type === "tummy") {
    return `data-tummy-id="${marker.id}" role="button" tabindex="0"`;
  }
  return `data-nap-id="${marker.id}" data-nap-index="${marker.index || ""}" role="button" tabindex="0"`;
}

function markerTimeText(label, at, type) {
  const point = pointOnCircle(at, 112);
  const rotation = tangentTextRotation(at);
  return `<text class="marker-time ${type}" x="${point.x}" y="${point.y}" text-anchor="middle" transform="rotate(${rotation} ${point.x} ${point.y})">${label}</text>`;
}

function markerIcon(type) {
  if (type === "feed") return "🤱";
  const icons = {
    nap: "☁",
    next: "☁",
    feed: "🤱",
    meal: "🍲",
    pumping: "●",
    "day-start": "☀",
    "day-end": "☾"
  };
  return icons[type] || "•";
}

function markerIconFa(type) {
  const icons = {
    nap: "\uf0c2",
    next: "\uf0c2",
    feed: "\ue53a",
    meal: "\ue4c6",
    pumping: "\uf043",
    tummy: "\ue59d",
    medication: "\uf484",
    "medication-recorded": "\uf484",
    awake: "\uf186",
    "day-start": "\uf6c4",
    "day-end": "\uf6c3"
  };
  return icons[type] || "\uf111";
}

function markerRotation(minutes) {
  return Math.round(135 + ringProgress(minutes) * 270);
}

function tangentTextRotation(minutes) {
  let rotation = markerRotation(minutes) + 90;
  if (rotation > 90 && rotation < 270) rotation += 180;
  return Math.round(rotation);
}

function babyDisplayName() {
  return state.babyName || "Bebê";
}

function pointOnCircle(minutes, radius) {
  return pointOnRingProgress(ringProgress(minutes), radius);
}

function pointOnRingProgress(progress, radius) {
  const angle = (135 + clamp(progress, 0, 1) * 270) * Math.PI / 180;
  return {
    x: roundSvg(120 + Math.cos(angle) * radius),
    y: roundSvg(120 + Math.sin(angle) * radius)
  };
}

function ringProgress(minutes) {
  const start = normalizeDayMinutes(currentRingStartMinutes);
  const end = normalizeDayMinutes(currentRingEndMinutes);
  let span = end - start;
  if (span <= 0) span += 24 * 60;
  if (span < 60) span = 24 * 60;

  let elapsed = normalizeDayMinutes(minutes) - start;
  if (elapsed < 0) elapsed += 24 * 60;
  return clamp(elapsed / span, 0, 1);
}

function normalizeDayMinutes(minutes) {
  return ((Math.round(minutes) % (24 * 60)) + 24 * 60) % (24 * 60);
}

function normalizeSleepDiary(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([id, entry]) => [
    String(id),
    {
      sleepEndPlace: ["crib", "crib-help", "crib-alone", "lap"].includes(entry?.sleepEndPlace) ? sleepEndPlaceKey(entry.sleepEndPlace) : legacySleepEndPlace(entry?.crib),
      crib: entry?.crib === "yes" || entry?.crib === "no" ? entry.crib : "",
      cribHelp: entry?.cribHelp === "yes" || entry?.cribHelp === "no" ? entry.cribHelp : "",
      wakeMood: ["happy", "calm", "upset", "crying"].includes(entry?.wakeMood) ? entry.wakeMood : "",
      sleepLatency: Number.isFinite(Number(entry?.sleepLatency)) && Number(entry.sleepLatency) > 0 ? String(Number(entry.sleepLatency)) : "",
      helpTypes: normalizeHelpTypes(entry?.helpTypes),
      feedingBeforeNap: entry?.feedingBeforeNap || "",
      pacifier: entry?.pacifier === "yes" || entry?.pacifier === "no" ? entry.pacifier : "",
      pacifierWake: entry?.pacifierWake === "yes" || entry?.pacifierWake === "no" ? entry.pacifierWake : "",
      synced: entry?.synced === true
    }
  ]));
}

function normalizeHelpTypes(value) {
  const allowed = new Set(["lap", "rocking", "chest-hand", "pacifier", "voice", "shush"]);
  return (Array.isArray(value) ? value : helpTypesFromLabel(value)).filter((item, index, list) => (
    allowed.has(item) && list.indexOf(item) === index
  ));
}

function roundSvg(value) {
  return Math.round(value * 100) / 100;
}

function canNotify() {
  return "Notification" in window && Notification.permission === "granted";
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    setAppUpdateStatus("Este navegador não oferece atualização automática.");
    return;
  }
  if (!window.__sonecaControllerChangeBound) {
    window.__sonecaControllerChangeBound = true;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (serviceWorkerReloading) return;
      serviceWorkerReloading = true;
      showAppUpdateCompleted();
      window.setTimeout(() => window.location.reload(), 700);
    });
  }

  return navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((registration) => {
    appServiceWorkerRegistration = registration;
    watchServiceWorkerRegistration(registration);
    if (registration.waiting && navigator.serviceWorker.controller) {
      showAppUpdateAvailable(registration.waiting);
    } else {
      hideAppUpdateAvailable();
      setAppUpdateStatus(isAppInstalled() ? "App instalado e atualizado." : "Você está usando a versão mais recente.");
    }
    registration.update?.().catch(() => {});
    return registration;
  }).catch(() => {
    setAppUpdateStatus("Não foi possível verificar atualizações agora.");
    updateNotificationHelp("Não consegui registrar o Service Worker. Avisos e modo offline podem falhar.");
    return null;
  });
}

function watchServiceWorkerRegistration(registration) {
  registration.addEventListener("updatefound", () => {
    const installingWorker = registration.installing;
    if (!installingWorker) return;
    setAppUpdateStatus("Baixando nova versão...");
    installingWorker.addEventListener("statechange", () => {
      if (installingWorker.state === "installed" && navigator.serviceWorker.controller) {
        showAppUpdateAvailable(installingWorker);
      }
    });
  });
}

function showAppUpdateAvailable(worker) {
  waitingServiceWorker = worker;
  setAppUpdateBusy(false);
  setAppUpdateStatus("Nova versão pronta para instalar.");
  if (els.updateAppButton) els.updateAppButton.hidden = false;
  if (els.appUpdateToast) els.appUpdateToast.hidden = false;
}

function hideAppUpdateAvailable() {
  waitingServiceWorker = null;
  setAppUpdateBusy(false);
  if (els.updateAppButton) els.updateAppButton.hidden = true;
  if (els.appUpdateToast) els.appUpdateToast.hidden = true;
}

function showAppUpdateCompleted() {
  waitingServiceWorker = null;
  setAppUpdateStatus("Atualização concluída. Abrindo a nova versão...");
  setAppUpdateBusy(false);
  if (els.updateAppButton) els.updateAppButton.hidden = true;
  if (els.updateAppToastButton) els.updateAppToastButton.hidden = true;
  if (els.appUpdateToast) {
    const title = els.appUpdateToast.querySelector("strong");
    const message = els.appUpdateToast.querySelector("div > span");
    if (title) title.textContent = "Atualização concluída";
    if (message) message.textContent = "Abrindo a nova versão do Soneca...";
    els.appUpdateToast.classList.add("is-complete");
    els.appUpdateToast.hidden = false;
  }
}

async function checkForAppUpdate() {
  if (!appServiceWorkerRegistration) {
    setAppUpdateStatus("Atualização automática indisponível neste navegador.");
    return;
  }
  if (els.checkAppUpdate) els.checkAppUpdate.disabled = true;
  setAppUpdateStatus("Procurando atualização...");
  try {
    await appServiceWorkerRegistration.update();
    if (appServiceWorkerRegistration.waiting) {
      showAppUpdateAvailable(appServiceWorkerRegistration.waiting);
    } else if (appServiceWorkerRegistration.installing) {
      const worker = await waitForPendingServiceWorker(appServiceWorkerRegistration);
      if (worker) showAppUpdateAvailable(worker);
      else {
        hideAppUpdateAvailable();
        setAppUpdateStatus("Você está usando a versão mais recente.");
      }
    } else {
      hideAppUpdateAvailable();
      setAppUpdateStatus("Você está usando a versão mais recente.");
    }
  } catch {
    setAppUpdateStatus("Não foi possível verificar agora. Tente novamente com internet.");
  } finally {
    if (els.checkAppUpdate) els.checkAppUpdate.disabled = false;
  }
}

async function applyAppUpdate() {
  if (!("serviceWorker" in navigator)) {
    setAppUpdateStatus("Atualização automática indisponível neste navegador.");
    return;
  }

  setAppUpdateBusy(true);
  setAppUpdateStatus("Preparando atualização...");

  try {
    const registration = appServiceWorkerRegistration || await navigator.serviceWorker.getRegistration();
    if (!registration) {
      setAppUpdateStatus("Não encontrei o atualizador do app. Feche e abra o Soneca novamente.");
      setAppUpdateBusy(false);
      return;
    }

    appServiceWorkerRegistration = registration;
    let worker = waitingServiceWorker || registration.waiting;
    if (!worker) {
      await registration.update();
      worker = await waitForPendingServiceWorker(registration);
    }

    if (!worker) {
      serviceWorkerReloading = true;
      showAppUpdateCompleted();
      window.setTimeout(() => window.location.reload(), 700);
      return;
    }

    waitingServiceWorker = worker;
    setAppUpdateStatus("Aplicando atualização...");
    worker.postMessage({ type: "SKIP_WAITING" });

    window.setTimeout(() => {
      if (serviceWorkerReloading) return;
      serviceWorkerReloading = true;
      showAppUpdateCompleted();
      window.setTimeout(() => window.location.reload(), 700);
    }, 2500);
  } catch {
    setAppUpdateStatus("Não foi possível atualizar agora. Confira a internet e tente novamente.");
    setAppUpdateBusy(false);
  }
}

function waitForPendingServiceWorker(registration, timeoutMs = 15000) {
  const current = registration.waiting || registration.installing;
  if (current?.state === "installed") return Promise.resolve(current);

  return new Promise((resolve) => {
    let worker = current;
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      resolve(value);
    };
    const watch = (candidate) => {
      if (!candidate) return;
      worker = candidate;
      if (candidate.state === "installed") {
        finish(candidate);
        return;
      }
      candidate.addEventListener("statechange", () => {
        if (candidate.state === "installed") finish(candidate);
        if (candidate.state === "redundant") finish(null);
      });
    };
    const timeout = window.setTimeout(() => finish(registration.waiting || null), timeoutMs);

    watch(worker);
    registration.addEventListener("updatefound", () => watch(registration.installing), { once: true });
  });
}

function setAppUpdateBusy(busy) {
  const buttons = [
    { element: els.updateAppButton, label: "Atualizar agora" },
    { element: els.updateAppToastButton, label: "Atualizar" }
  ];

  buttons.forEach(({ element, label }) => {
    if (!element) return;
    element.disabled = busy;
    element.classList.toggle("is-loading", busy);
    element.setAttribute("aria-busy", String(busy));
    element.textContent = busy ? "Atualizando..." : label;
    if (!busy) element.hidden = false;
  });

  if (!els.appUpdateToast) return;
  const title = els.appUpdateToast.querySelector("strong");
  const message = els.appUpdateToast.querySelector("div > span");
  els.appUpdateToast.classList.toggle("is-updating", busy);
  els.appUpdateToast.classList.remove("is-complete");
  if (title) title.textContent = busy ? "Atualizando o Soneca" : "Nova versão disponível";
  if (message) message.textContent = busy
    ? "Aguarde enquanto a nova versão é instalada..."
    : "Atualize para usar as correções mais recentes.";
}

function setAppUpdateStatus(message) {
  if (els.appUpdateStatus) els.appUpdateStatus.textContent = message;
}

function handleInstallPromptAvailable(event) {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (els.installAppButton) els.installAppButton.hidden = false;
}

async function installAppFromPrompt() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  if (els.installAppButton) els.installAppButton.hidden = true;
}

function handleAppInstalled() {
  deferredInstallPrompt = null;
  if (els.installAppButton) els.installAppButton.hidden = true;
  setAppUpdateStatus("App instalado e atualizado.");
}

function isAppInstalled() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function loadState() {
  try {
    const loaded = { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
    loaded.dayStart = normalizeTimeField(loaded.dayStart) || DEFAULT_DAY_START;
    loaded.lastWake = normalizeTimeField(loaded.lastWake);
    loaded.bedtime = normalizeTimeField(loaded.bedtime) || defaultState.bedtime;
    loaded.plannedNapCount = clamp(Math.round(Number(loaded.plannedNapCount) || defaultState.plannedNapCount), 1, 8);
    loaded.dayStartOverride = Boolean(loaded.dayStartOverride);
    loaded.activeNapResumeId = loaded.activeNapResumeId ? String(loaded.activeNapResumeId) : null;
    loaded.activeNapAwakeMinutes = normalizeNapAwakeMinutes(loaded.activeNapAwakeMinutes);
    loaded.activeNapGoalDuration = normalizeNapGoalDuration(loaded.activeNapGoalDuration);
    loaded.activeNightId = loaded.activeNightId ? String(loaded.activeNightId) : null;
    loaded.nightRoutineId = loaded.nightRoutineId ? String(loaded.nightRoutineId) : null;
    loaded.nightRoutineStartedAt = loaded.nightRoutineStartedAt && !Number.isNaN(new Date(loaded.nightRoutineStartedAt).getTime())
      ? new Date(loaded.nightRoutineStartedAt).toISOString()
      : null;
    loaded.feedingOptions = { ...defaultState.feedingOptions, ...(loaded.feedingOptions || {}) };
    loaded.weeklyIngredients = loaded.weeklyIngredients?.weekStart
      ? { ...MealMenu.normalize(loaded.weeklyIngredients), babyName: loaded.weeklyIngredients.babyName || loaded.babyName || "Bebê", synced: Boolean(loaded.weeklyIngredients.synced) }
      : null;
    loaded.mealRules = loaded.mealRules
      ? { ...MealMenu.normalizeRules(loaded.mealRules), updatedAt: loaded.mealRules.updatedAt || "", synced: Boolean(loaded.mealRules.synced) }
      : null;
    loaded.sleepDiary = normalizeSleepDiary(loaded.sleepDiary);
    loaded.sleepSignals = (Array.isArray(loaded.sleepSignals) ? loaded.sleepSignals : [])
      .filter((record) => record?.id && !Number.isNaN(new Date(record.at).getTime()))
      .map((record) => ({ ...record, signals: Array.isArray(record.signals) ? record.signals : [], synced: Boolean(record.synced) }))
      .sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 500);
    loaded.medicationPlans = (Array.isArray(loaded.medicationPlans) ? loaded.medicationPlans : []).filter((plan) => plan?.id && plan?.name);
    loaded.medicationDoses = (Array.isArray(loaded.medicationDoses) ? loaded.medicationDoses : []).filter((dose) => dose?.id && dose?.planId && !Number.isNaN(new Date(dose.at).getTime()));
    loaded.sleepNoticeLead = { ...AdaptiveSleep.DEFAULT_LEAD, ...(loaded.sleepNoticeLead || {}) };
    loaded.activeNightAwakenings = normalizeAwakenings(loaded.activeNightAwakenings || []);
    loaded.babyBirthDate = normalizeDateInputValue(loaded.babyBirthDate);
    loaded.babyAge = Number.isFinite(Number(loaded.babyAge)) ? clamp(Number(loaded.babyAge), 0, 36) : defaultState.babyAge;
    if (loaded.babyBirthDate) {
      loaded.babyAge = ageMonthsFromBirthDate(loaded.babyBirthDate);
    }
    loaded.naps = (loaded.naps || []).map((nap) => {
      const duration = safeDuration(nap);
      const goalDuration = Number(nap.goalDuration) || 0;
      return {
        ...nap,
        id: nap.id || stableNapId(nap),
        dayStart: normalizeTimeField(nap.dayStart) || loaded.dayStart,
        bedtime: normalizeTimeField(nap.bedtime) || loaded.bedtime,
        lastWake: normalizeTimeField(nap.lastWake),
        babyAge: Number.isFinite(Number(nap.babyAge)) ? Number(nap.babyAge) : loaded.babyAge,
        duration,
        goalDuration,
        goalPercent: goalDuration ? napGoalPercent(duration, goalDuration) : Number(nap.goalPercent || 0),
        synced: Boolean(nap.synced)
      };
    });
    loaded.nights = (loaded.nights || []).map((night) => {
      const awakenings = normalizeAwakenings(night.awakenings || []);
      const duration = safeDuration(night);
      return {
        ...night,
        type: "night",
        id: night.id || stableNapId(night),
        dayStart: normalizeTimeField(night.dayStart) || loaded.dayStart,
        bedtime: normalizeTimeField(night.bedtime) || loaded.bedtime,
        lastWake: normalizeTimeField(night.lastWake),
        babyAge: Number.isFinite(Number(night.babyAge)) ? Number(night.babyAge) : loaded.babyAge,
        awakenings,
        awakeDuration: nightAwakeMinutes({ ...night, awakenings, duration }),
        duration,
        synced: Boolean(night.synced)
      };
    }).sort((a, b) => new Date(b.end) - new Date(a.end));
    if (!loaded.cycleStartAt && loaded.nights[0]) {
      loaded.cycleStartAt = loaded.nights[0].end;
    }
    loaded.feedings = dedupeFeedings((loaded.feedings || []).map((feeding) => ({
      ...feeding,
      id: feeding.id || `feed-legacy-${Math.abs(hashString(feedingIdentity(feeding)))}`,
      at: feeding.at,
      type: feeding.type || "breast",
      side: feeding.side || "",
      pumpOtherSide: feedingPumpOtherSideValue(feeding.pumpOtherSide),
      babyAge: Number.isFinite(Number(feeding.babyAge)) ? Number(feeding.babyAge) : loaded.babyAge,
      dayStart: normalizeTimeField(feeding.dayStart) || loaded.dayStart,
      synced: Boolean(feeding.synced)
    })).filter((feeding) => !Number.isNaN(new Date(feeding.at).getTime())))
      .sort((a, b) => new Date(b.at) - new Date(a.at));
    loaded.meals = (loaded.meals || []).map((meal) => {
      const at = new Date(meal.at || "");
      if (!meal.id || Number.isNaN(at.getTime())) return null;
      return {
        id: String(meal.id),
        babyName: meal.babyName || "",
        at: at.toISOString(),
        food: String(meal.food || "").trim(),
        water: Boolean(meal.water),
        mealType: meal.mealType || "",
        synced: Boolean(meal.synced)
      };
    }).filter(Boolean).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 240);
    loaded.pumpingPlan = { ...defaultState.pumpingPlan, ...(loaded.pumpingPlan || {}) };
    loaded.pumpingPlan.active = Boolean(loaded.pumpingPlan.active);
    loaded.pumpingPlan.coverageHours = Math.min(24, Math.max(1, Number(loaded.pumpingPlan.coverageHours) || 8));
    loaded.pumpingPlan.mlPerFeeding = Math.min(500, Math.max(10, Number(loaded.pumpingPlan.mlPerFeeding) || 150));
    loaded.pumpingPlan.initialStoredMl = Math.max(0, Number(loaded.pumpingPlan.initialStoredMl) || 0);
    loaded.pumpingPlan.preferredSide = "left";
    loaded.pumpings = (loaded.pumpings || []).map((record) => {
      const at = new Date(record.at);
      if (Number.isNaN(at.getTime())) return null;
      return {
        ...record,
        id: record.id || `pump-legacy-${Math.abs(hashString(`${record.at}|${record.side}|${record.amountMl}`))}`,
        at: at.toISOString(),
        side: ["left", "right", "both"].includes(record.side) ? record.side : "both",
        amountMl: Math.max(1, Math.round(Number(record.amountMl) || 0)),
        note: record.note || "",
        synced: Boolean(record.synced)
      };
    }).filter(Boolean)
      .sort((a, b) => new Date(b.at) - new Date(a.at));
    loaded.pumpingUses = (loaded.pumpingUses || []).map((record) => {
      const at = new Date(record.at || "");
      const amountMl = Math.round(Number(record.amountMl) || 0);
      if (!isPumpingUseRecord(record) || Number.isNaN(at.getTime()) || amountMl < 1) return null;
      return { ...record, at: at.toISOString(), amountMl, synced: Boolean(record.synced) };
    }).filter(Boolean).sort((a, b) => new Date(b.at) - new Date(a.at));
    loaded.pumpingMerges = (loaded.pumpingMerges || []).map((record) => {
      const at = new Date(record.at || "");
      if (!record.id || !record.sourceId || !record.targetId || record.sourceId === record.targetId || Number.isNaN(at.getTime())) return null;
      return { ...record, at: at.toISOString(), synced: Boolean(record.synced) };
    }).filter(Boolean).sort((a, b) => new Date(a.at) - new Date(b.at));
    loaded.pumpingDiscards = (loaded.pumpingDiscards || []).map((record) => {
      const normalized = sheetRecordToPumpingDiscard(record);
      return normalized ? { ...normalized, synced: Boolean(record.synced) } : null;
    }).filter(Boolean)
      .sort((a, b) => new Date(b.at) - new Date(a.at));
    loaded.diapers = dedupeDiapers((loaded.diapers || []).map((diaper) => ({
      ...diaper,
      id: diaper.id || `diaper-legacy-${Math.abs(hashString(diaperIdentity(diaper)))}`,
      at: diaper.at,
      type: diaperTypeKey(diaper.type),
      babyAge: Number.isFinite(Number(diaper.babyAge)) ? Number(diaper.babyAge) : loaded.babyAge,
      dayStart: normalizeTimeField(diaper.dayStart) || loaded.dayStart,
      synced: Boolean(diaper.synced)
    })).filter((diaper) => !Number.isNaN(new Date(diaper.at).getTime())))
      .sort((a, b) => new Date(b.at) - new Date(a.at));
    loaded.tummyTimes = dedupeTummyTimes((loaded.tummyTimes || []).map((item) => ({
      ...item,
      id: item.id || `tummy-legacy-${Math.abs(hashString(tummyTimeIdentity(item)))}`,
      at: item.at,
      duration: clamp(Math.round(Number(item.duration) || 0), 1, 120),
      babyAge: Number.isFinite(Number(item.babyAge)) ? Number(item.babyAge) : loaded.babyAge,
      dayStart: normalizeTimeField(item.dayStart) || loaded.dayStart,
      synced: Boolean(item.synced)
    })).filter((item) => !Number.isNaN(new Date(item.at).getTime())))
      .sort((a, b) => new Date(b.at) - new Date(a.at));
  if (loaded.nights[0]) {
      const latestNightStart = new Date(loaded.nights[0].start);
      const latestNightEnd = new Date(loaded.nights[0].end);
      const currentCycle = new Date(loaded.cycleStartAt || "");
      const nightEndShouldResetCycle = !loaded.dayStartOverride
        || Number.isNaN(currentCycle.getTime())
        || latestNightEnd > currentCycle;
      if (!Number.isNaN(latestNightEnd.getTime()) && nightEndShouldResetCycle) {
        loaded.cycleStartAt = latestNightEnd.toISOString();
        loaded.dayStart = minutesToTime(dateToDayMinutes(latestNightEnd));
        loaded.dayStartOverride = false;
        if (!loaded.naps.length) {
          loaded.lastWake = loaded.dayStart;
        }
      }
    }
    if (loaded.naps.length) {
      const latestNap = loaded.naps.slice().sort((a, b) => new Date(b.end) - new Date(a.end))[0];
      const latestWake = new Date(latestNap.end);
      if (!Number.isNaN(latestWake.getTime())) {
        loaded.lastWake = minutesToTime(dateToDayMinutes(latestWake));
      }
    }
    normalizeManualCycleDate(loaded);
    if (applyVerifiedLiviaBirthDate(loaded)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
    }
    return loaded;
  } catch {
    return { ...defaultState };
  }
}

function normalizeManualCycleDate(loaded) {
  if (!loaded?.dayStartOverride || loaded.activeNightStart) return;
  const cycleStart = new Date(loaded.cycleStartAt || "");
  if (Number.isNaN(cycleStart.getTime())) return;

  const today = new Date();
  const sameDay = cycleStart.getFullYear() === today.getFullYear()
    && cycleStart.getMonth() === today.getMonth()
    && cycleStart.getDate() === today.getDate();
  if (sameDay) return;

  const minutes = safeTimeToMinutes(loaded.dayStart || DEFAULT_DAY_START, 7 * 60);
  today.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  if (today <= new Date()) {
    loaded.cycleStartAt = today.toISOString();
  }
}

function loadSyncMeta() {
  try {
    const saved = JSON.parse(localStorage.getItem(SYNC_META_KEY) || "null");
    const savedStatus = saved?.status === "syncing" ? "warning" : saved?.status;
    return {
      lastSuccessAt: saved?.lastSuccessAt || null,
      lastAttemptAt: saved?.lastAttemptAt || null,
      status: savedStatus || "idle",
      message: saved?.status === "syncing" ? "A última sincronização foi interrompida. Tente novamente." : saved?.message || "Toque em sincronizar para conferir a planilha.",
      changes: Array.isArray(saved?.changes) ? saved.changes.slice(0, 8) : []
    };
  } catch {
    return { lastSuccessAt: null, lastAttemptAt: null, status: "idle", message: "Toque em sincronizar para conferir a planilha.", changes: [] };
  }
}

function saveSyncMeta() {
  localStorage.setItem(SYNC_META_KEY, JSON.stringify(syncMeta));
}

function markSyncSuccess(message) {
  syncMeta.lastSuccessAt = new Date().toISOString();
  syncMeta.lastAttemptAt = syncMeta.lastSuccessAt;
  syncMeta.status = "success";
  syncMeta.message = message;
  saveSyncMeta();
  renderSyncCenter();
}

function markSyncWarning(message) {
  syncMeta.lastAttemptAt = new Date().toISOString();
  syncMeta.status = "warning";
  syncMeta.message = message;
  saveSyncMeta();
  renderSyncCenter();
}

function markSyncError(message) {
  syncMeta.lastAttemptAt = new Date().toISOString();
  syncMeta.status = "error";
  syncMeta.message = message;
  saveSyncMeta();
  renderSyncCenter();
}

function pendingSyncCount() {
  const recordCount = [state.naps, state.nights, state.feedings, state.meals, state.pumpings, state.pumpingUses, state.pumpingMerges, state.pumpingDiscards, state.diapers, state.tummyTimes, state.sleepSignals, state.medicationPlans, state.medicationDoses]
    .reduce((total, records) => total + (records || []).filter((record) => record?.synced !== true).length, 0);
  const diaryCount = Object.values(state.sleepDiary || {}).filter((entry) => entry?.synced === false).length;
  return recordCount + diaryCount;
}

function currentSharedTimerLabel() {
  if (sharedSessionCheckFailed) return "Não foi possível confirmar";
  if (!sharedSessionChecked) return "Conferindo...";
  if (confirmedSharedSession) {
    const startedAt = activeSessionStartDate(confirmedSharedSession);
    if (Number.isNaN(startedAt.getTime())) return "Ativo, horário indisponível";
    if (confirmedSharedSession.type === "night") return `Sono noturno desde ${timeLabel(startedAt)}`;
    if (confirmedSharedSession.type === "routine") return `Rotina desde ${timeLabel(startedAt)}`;
    return `Soneca desde ${timeLabel(startedAt)}`;
  }
  return "Nenhum ativo";
}

function closedLocalTimerDetail() {
  if (state.activeNapStart) return `Soneca iniciada às ${timeLabel(new Date(state.activeNapStart))}`;
  if (state.activeNightStart) return `Sono noturno iniciado às ${timeLabel(new Date(state.activeNightStart))}`;
  if (nightRoutineIsActive()) return `Rotina iniciada às ${timeLabel(new Date(state.nightRoutineStartedAt))}`;
  return "Timer removido da planilha";
}

function formatSyncMoment(value) {
  const date = new Date(value || "");
  if (Number.isNaN(date.getTime())) return "Ainda não sincronizado";
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  return sameDay
    ? `Hoje, ${date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
    : date.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function renderSyncCenter() {
  if (!els.syncStatusBanner) return;
  const pending = pendingSyncCount();
  const online = navigator.onLine;
  const status = manualSheetSyncInFlight || syncMeta.status === "syncing"
    ? "syncing"
    : !online || syncMeta.status === "error"
      ? "error"
      : pending > 0 || syncMeta.status === "warning" || sharedSessionCheckFailed
        ? "warning"
        : syncMeta.lastSuccessAt
          ? "success"
          : "idle";
  const statusContent = {
    syncing: ["Sincronizando agora", "Buscando registros e timer ativo na planilha.", "fa-arrows-rotate"],
    error: [online ? "Sincronização com erro" : "Sem conexão", online ? syncMeta.message : "Os dados ficam salvos neste aparelho e serão enviados quando a internet voltar.", "fa-cloud-xmark"],
    warning: [
      pending > 0 ? "Há dados para enviar" : "Sincronização parcial",
      pending > 0
        ? `${pending} registro(s) permanecem salvo(s) somente neste aparelho.`
        : sharedSessionCheckFailed
          ? "Os registros foram carregados, mas o timer compartilhado não pôde ser confirmado."
          : syncMeta.message,
      "fa-cloud-arrow-up"
    ],
    success: ["Tudo sincronizado", syncMeta.message, "fa-cloud-circle-check"],
    idle: ["Pronto para sincronizar", syncMeta.message, "fa-cloud"]
  }[status];

  els.syncStatusBanner.dataset.status = status;
  els.syncStatusBanner.querySelector(".sync-status-icon").innerHTML = `<i class="fa-solid ${statusContent[2]}"></i>`;
  els.syncStatusTitle.textContent = statusContent[0];
  els.syncStatusText.textContent = statusContent[1];
  els.syncLastSuccess.textContent = formatSyncMoment(syncMeta.lastSuccessAt);
  els.syncPendingCount.textContent = String(pending);
  els.syncConnection.textContent = online ? "Online" : "Offline";
  els.syncActiveTimer.textContent = currentSharedTimerLabel();
  if (els.syncAlertDot) els.syncAlertDot.hidden = status !== "warning" && status !== "error";

  const iconByType = { nap: "fa-cloud-moon", night: "fa-moon", feeding: "fa-person-breastfeeding", pumping: "fa-droplet", pumpingUse: "fa-glass-water", pumpingMerge: "fa-jar", pumpingDiscard: "fa-trash-can", diaper: "fa-baby", tummy: "fa-child-reaching", diary: "fa-book", timer: "fa-stopwatch" };
  const visibleChanges = visibleSyncChanges();
  els.syncChangesList.innerHTML = visibleChanges.length
    ? visibleChanges.map((change) => `
      <div class="sync-change-item">
        <i class="fa-solid ${iconByType[change.type] || "fa-arrows-rotate"}" aria-hidden="true"></i>
        <div><strong>${escapeHtml(change.title || "Alteração recebida")}</strong><span>${escapeHtml(syncChangeDisplayDetail(change))}</span></div>
        <small>${escapeHtml(formatSyncMoment(change.receivedAt).replace("Hoje, ", ""))}</small>
      </div>`).join("")
    : '<p class="sync-empty">Nenhuma alteração nova recebida neste aparelho.</p>';
}

function visibleSyncChanges() {
  const changes = Array.isArray(syncMeta.changes) ? syncMeta.changes : [];
  const todayKey = dateInputValue(new Date());
  const latestClosedAt = changes
    .filter((change) => String(change.id || "").startsWith("timer-closed:") || change.title === "Timer encerrado em outro aparelho")
    .reduce((latest, change) => Math.max(latest, new Date(change.receivedAt || 0).getTime() || 0), 0);
  return changes
    .filter((change) => {
      const receivedAtDate = new Date(change.receivedAt || "");
      if (Number.isNaN(receivedAtDate.getTime()) || dateInputValue(receivedAtDate) !== todayKey) return false;
      if (!String(change.id || "").startsWith("active:")) return true;
      return !latestClosedAt || receivedAtDate.getTime() > latestClosedAt;
    })
    .sort((a, b) => new Date(b.receivedAt || 0) - new Date(a.receivedAt || 0))
    .slice(0, 5);
}

function syncChangeDisplayDetail(change) {
  const detail = change.detail || "Dados atualizados";
  if (!["nap", "night"].includes(change.type) || /^\d{2}\/\d{2}\/\d{4}/.test(detail)) return detail;
  const start = new Date(change.at || "");
  return Number.isNaN(start.getTime()) ? detail : `${start.toLocaleDateString("pt-BR")} · ${detail}`;
}

function sharedRecordSnapshot() {
  const records = new Map();
  const add = (type, id, title, detail, at) => {
    if (!id) return;
    records.set(`${type}:${id}`, { id: `${type}:${id}`, type, title, detail, at });
  };
  (state.naps || []).forEach((record) => add("nap", record.id || napIdentity(record), "Soneca recebida", syncRecordTimeDetail(record.start, record.end), record.start));
  (state.nights || []).forEach((record) => add("night", record.id || napIdentity(record), "Sono noturno recebido", syncRecordTimeDetail(record.start, record.end), record.start));
  (state.feedings || []).forEach((record) => add("feeding", record.id || feedingIdentity(record), "Mamada recebida", syncSingleTimeDetail(record.at), record.at));
  (state.meals || []).forEach((record) => add("meal", record.id, "Alimentação recebida", `${record.food} · ${syncSingleTimeDetail(record.at)}`, record.at));
  (state.pumpings || []).forEach((record) => add("pumping", record.id, "Estoque atualizado", `${record.amountMl || 0} ml · ${syncSingleTimeDetail(record.at)}`, record.at));
  (state.pumpingUses || []).forEach((record) => add("pumpingUse", record.id, "Leite utilizado", `${record.amountMl || 0} ml · ${syncSingleTimeDetail(record.at)}`, record.at));
  (state.pumpingMerges || []).forEach((record) => add("pumpingMerge", record.id, "Potes unificados", syncSingleTimeDetail(record.at), record.at));
  (state.pumpingDiscards || []).forEach((record) => add("pumpingDiscard", record.id, "Leite vencido descartado", `${record.amountMl || 0} ml · ${syncSingleTimeDetail(record.at)}`, record.at));
  (state.diapers || []).forEach((record) => add("diaper", record.id || diaperIdentity(record), "Troca de fralda recebida", syncSingleTimeDetail(record.at), record.at));
  (state.tummyTimes || []).forEach((record) => add("tummy", record.id || tummyTimeIdentity(record), "Tummy time recebido", syncSingleTimeDetail(record.at), record.at));
  (state.sleepSignals || []).forEach((record) => add("sleepSignal", record.id, "Sinal de sono recebido", syncSingleTimeDetail(record.at), record.at));
  Object.entries(state.sleepDiary || {}).forEach(([id, record]) => add("diary", id, "Diário do sono atualizado", "Detalhes da soneca recebidos", record?.updatedAt));
  return records;
}

function syncRecordTimeDetail(startValue, endValue) {
  const start = new Date(startValue || "");
  const end = new Date(endValue || "");
  if (Number.isNaN(start.getTime())) return "Horário atualizado";
  const date = start.toLocaleDateString("pt-BR");
  if (Number.isNaN(end.getTime())) return `${date} · início às ${timeLabel(start)}`;
  const endDate = end.toLocaleDateString("pt-BR");
  return date === endDate
    ? `${date} · ${timeLabel(start)}–${timeLabel(end)}`
    : `${date} ${timeLabel(start)} – ${endDate} ${timeLabel(end)}`;
}

function syncSingleTimeDetail(value) {
  const date = new Date(value || "");
  return Number.isNaN(date.getTime()) ? "Horário atualizado" : `Registrado às ${timeLabel(date)}`;
}

function receivedSyncChanges(beforeRecords) {
  const afterRecords = sharedRecordSnapshot();
  return Array.from(afterRecords.values())
    .filter((record) => !beforeRecords.has(record.id))
    .sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0))
    .slice(0, 8)
    .map((record) => ({ ...record, receivedAt: new Date().toISOString() }));
}

function rememberSyncChanges(changes) {
  if (!changes?.length) return;
  const combined = [...changes, ...(syncMeta.changes || [])];
  const supersededIds = new Set(changes.map((change) => String(change.supersedesId || "")).filter(Boolean));
  const seen = new Set();
  syncMeta.changes = combined.filter((change) => {
    const key = String(change.id || `${change.title}:${change.detail}`);
    if (supersededIds.has(key)) return false;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 8);
  saveSyncMeta();
  renderSyncCenter();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderSyncCenter();
}

function closeAllSheets(exceptSheet = null) {
  [
    els.syncCenterSheet,
    els.installSheet,
    els.profileSheet,
    els.historySheet,
    els.diarySheet,
    els.sleepSignalsSheet,
    els.activitiesSheet,
    els.reportSheet,
    els.moodSheet,
    els.startSheet,
    els.napStartSheet,
    els.nightTimeSheet,
    els.manualNapSheet,
    els.feedingSheet,
    els.mealSheet,
    els.pumpingSheet,
    els.diaperSheet,
    els.medicationSheet,
    els.tummyTimeSheet
  ].forEach((sheet) => {
    if (sheet && sheet !== exceptSheet) {
      sheet.setAttribute("aria-hidden", "true");
    }
  });
  updateSheetOpenState();
}

function setSheetOpen(sheet, open) {
  if (!sheet) return;
  if (open) {
    toggleTopPopover(null);
    closeAllSheets(sheet);
  }
  sheet.setAttribute("aria-hidden", open ? "false" : "true");
  updateSheetOpenState();
}

function updateSheetOpenState() {
  const hasOpenSheet = [
    els.syncCenterSheet,
    els.installSheet,
    els.profileSheet,
    els.historySheet,
    els.diarySheet,
    els.sleepSignalsSheet,
    els.activitiesSheet,
    els.reportSheet,
    els.moodSheet,
    els.startSheet,
    els.napStartSheet,
    els.nightTimeSheet,
    els.manualNapSheet,
    els.feedingSheet,
    els.mealSheet,
    els.pumpingSheet,
    els.diaperSheet,
    els.medicationSheet,
    els.tummyTimeSheet
  ].some((sheet) => sheet && sheet.getAttribute("aria-hidden") === "false");
  document.body.classList.toggle("sheet-open", hasOpenSheet);
}

function toggleSyncCenter(open) {
  setSheetOpen(els.syncCenterSheet, open);
  if (open) renderSyncCenter();
}

function toggleInstallSheet(open) {
  setSheetOpen(els.installSheet, open);
  if (open) {
    if (els.installedAppVersion) els.installedAppVersion.textContent = APP_VERSION;
    if (waitingServiceWorker || appServiceWorkerRegistration?.waiting) {
      showAppUpdateAvailable(waitingServiceWorker || appServiceWorkerRegistration.waiting);
    } else if (appServiceWorkerRegistration) {
      setAppUpdateStatus(isAppInstalled() ? "App instalado e atualizado." : "Você está usando a versão mais recente.");
    }
  }
}

function toggleProfileSheet(open) {
  setSheetOpen(els.profileSheet, open);
  if (open) {
    renderMealRules();
    renderWeeklyIngredients();
  }
}

function toggleHistorySheet(open) {
  setSheetOpen(els.historySheet, open);
  if (open) renderHistory();
}

function toggleDiarySheet(open) {
  setSheetOpen(els.diarySheet, open);
  if (open) renderSleepDiary();
}

function toggleActivitiesSheet(open) {
  setSheetOpen(els.activitiesSheet, open);
  if (open) renderActivities();
}

function toggleReportSheet(open) {
  setSheetOpen(els.reportSheet, open);
  if (open) {
    renderReport();
  }
}

function toggleMoodSheet(open) {
  if (open && !state.activeNapStart) return;
  setSheetOpen(els.moodSheet, open);
}

function toggleStartSheet(open) {
  if (open) toggleNapStartSheet(false);
  if (open) toggleNightTimeSheet(false);
  if (open && els.startInfoText) {
    els.startInfoText.textContent = "";
    els.startInfoText.hidden = true;
  }
  setSheetOpen(els.startSheet, open);
}

function toggleNapStartSheet(open) {
  if (open && els.napStartTime) els.napStartTime.value = "";
  setSheetOpen(els.napStartSheet, open);
}

function toggleNightTimeSheet(open) {
  setSheetOpen(els.nightTimeSheet, open);
}

function openManualRecordSheet(type = "nap") {
  manualRecordType = type;
  const end = type === "night" ? defaultManualNightEnd() : new Date();
  const start = type === "night" ? defaultManualNightStart(end) : new Date(end.getTime() - 45 * 60000);

  els.manualTitle.textContent = type === "night" ? "Adicionar sono noturno anterior" : "Adicionar soneca anterior";
  els.saveManualNap.textContent = type === "night" ? "Salvar sono noturno" : "Salvar soneca";
  els.manualMoodOptions.hidden = type === "night";
  els.manualStart.value = toDateTimeLocalValue(start);
  els.manualEnd.value = toDateTimeLocalValue(end);
  showManualError("");
  selectManualMood("");
  toggleManualNapSheet(true);
}

function defaultManualNightEnd() {
  const end = new Date();
  end.setHours(6, 10, 0, 0);
  if (new Date() < end) end.setDate(end.getDate() - 1);
  return end;
}

function defaultManualNightStart(end) {
  const start = new Date(end);
  start.setDate(start.getDate() - 1);
  start.setHours(21, 0, 0, 0);
  return start;
}

function toggleManualNapSheet(open) {
  setSheetOpen(els.manualNapSheet, open);
}

function openFeedingSheet(manual = false) {
  renderFeedingTypeOptions();
  els.feedingTitle.textContent = manual ? "Adicionar mamada anterior" : "Registrar mamada";
  const fedAt = new Date();
  if (manual) fedAt.setMinutes(fedAt.getMinutes() - 60);
  els.feedingTime.value = manual ? toDateTimeLocalValue(fedAt) : "";
  els.feedingNote.value = "";
  els.feedingPumpOtherSide.checked = false;
  selectFeedSide(selectedFeedSide || "left");
  updateFeedingSideVisibility();
  showFeedingError("");
  toggleFeedingSheet(true);
}

function toggleFeedingSheet(open) {
  setSheetOpen(els.feedingSheet, open);
}

function openMealSheet() {
  els.mealFormCard.hidden = false;
  els.foodCatalogCard.hidden = true;
  els.mealTime.value = "";
  els.mealType.value = new Date().getHours() < 11 ? "morningSnack" : "lunch";
  renderMealTypeOptions();
  els.mealFood.value = "";
  els.mealWater.checked = false;
  els.mealError.textContent = "";
  renderMealSuggestions();
  toggleMealSheet(true);
  els.mealSuggestions.querySelector("input:checked")?.focus();
}

function openFoodCatalog() {
  if (!FoodCatalog) return;
  els.foodCatalogCategory.innerHTML = '<option value="all">Todos os grupos</option>' + FoodCatalog.categories.map((category) =>
    `<option value="${category.id}">${category.label}</option>`).join("");
  els.foodCatalogSearch.value = "";
  els.foodCatalogCategory.value = "all";
  renderFoodCatalog();
  els.mealFormCard.hidden = true;
  els.foodCatalogCard.hidden = false;
  els.foodCatalogSearch.focus();
}

function backToMeal() {
  els.foodCatalogCard.hidden = true;
  els.mealFormCard.hidden = false;
  els.openFoodCatalog.focus();
}

function renderFoodCatalog() {
  const foods = FoodCatalog.search(els.foodCatalogSearch.value, els.foodCatalogCategory.value);
  const labels = Object.fromEntries(FoodCatalog.categories.map(({ id, label }) => [id, label]));
  els.foodCatalogCount.textContent = `${foods.length} ${foods.length === 1 ? "alimento" : "alimentos"}`;
  els.foodCatalogList.innerHTML = foods.length ? foods.map((food) => `
    <article class="food-catalog-item">
      <small>${escapeHtml(labels[food.category] || "")}</small>
      <h3>${escapeHtml(food.name)}</h3>
      <p>${escapeHtml(food.offer)}</p>
    </article>
  `).join("") : '<p class="fineprint">Nenhum alimento encontrado. Tente outro nome ou grupo.</p>';
}

function mealRulesControls() {
  return [els.mealActiveMorningSnack, els.mealActiveLunch, els.mealActiveAfternoonSnack, els.mealActiveDinner,
    els.mealCountVegetables, els.mealCountProteins, els.mealCountGreens, els.mealCountGrains,
    els.mealCountBeans, els.mealCountFruits, els.mealRotateEffects, els.mealMondayEffect,
    els.mealRestrictedFoods];
}

function currentMealRules() {
  return MealMenu.normalizeRules(state.mealRules);
}

function renderMealTypeOptions() {
  const rules = currentMealRules();
  const age = MealMenu.ageGuidance(currentBabyAgeMonths());
  [...els.mealType.options].forEach((option) => {
    option.disabled = !rules.activeTypes[option.value] || !age.meals.includes(option.value);
  });
  if (![...els.mealType.options].some((option) => option.value === els.mealType.value && !option.disabled)) {
    els.mealType.value = [...els.mealType.options].find((option) => !option.disabled)?.value || "";
  }
}

function renderMealRules() {
  const rules = currentMealRules();
  const enabled = MealMenu.mealTypes.filter((type) => rules.activeTypes[type]);
  els.mealRulesSummary.textContent = enabled.map(mealTypeLabel).join(" · ") || "Nenhuma refeição ativa";
  if (mealRulesEditing) return;
  [[els.mealActiveMorningSnack, "morningSnack"], [els.mealActiveLunch, "lunch"],
    [els.mealActiveAfternoonSnack, "afternoonSnack"], [els.mealActiveDinner, "dinner"]]
    .forEach(([field, type]) => { field.checked = rules.activeTypes[type]; });
  [[els.mealCountVegetables, "vegetables"], [els.mealCountProteins, "proteins"],
    [els.mealCountGreens, "greens"], [els.mealCountGrains, "grains"],
    [els.mealCountBeans, "beans"], [els.mealCountFruits, "fruits"]]
    .forEach(([field, group]) => { field.value = String(rules.counts[group]); });
  els.mealRotateEffects.checked = rules.rotateEffects;
  els.mealMondayEffect.value = rules.mondayEffect;
  els.mealRestrictedFoods.value = rules.restrictedFoods.join(", ");
  els.mealMondayEffect.disabled = !rules.rotateEffects;
  els.mealRulesStatus.textContent = state.mealRules
    ? state.mealRules.synced ? "Regras sincronizadas entre aparelhos." : "Regras salvas neste aparelho; aguardando sincronização."
    : "Usando as regras iniciais. Salve para compartilhar entre aparelhos.";
}

function mealRulesFromForm() {
  return {
    activeTypes: {
      morningSnack: els.mealActiveMorningSnack.checked, lunch: els.mealActiveLunch.checked,
      afternoonSnack: els.mealActiveAfternoonSnack.checked, dinner: els.mealActiveDinner.checked
    },
    counts: {
      vegetables: Number(els.mealCountVegetables.value), proteins: Number(els.mealCountProteins.value),
      greens: Number(els.mealCountGreens.value), grains: Number(els.mealCountGrains.value),
      beans: Number(els.mealCountBeans.value), fruits: Number(els.mealCountFruits.value)
    },
    rotateEffects: els.mealRotateEffects.checked,
    mondayEffect: els.mealMondayEffect.value,
    restrictedFoods: MealMenu.ingredients(els.mealRestrictedFoods.value)
  };
}

function saveMealRulesFromForm() {
  const fields = [els.mealCountVegetables, els.mealCountProteins, els.mealCountGreens,
    els.mealCountGrains, els.mealCountBeans, els.mealCountFruits];
  if (fields.some((field) => field.value === "" || !Number.isInteger(Number(field.value)) || Number(field.value) < Number(field.min) || Number(field.value) > 5)) {
    els.mealRulesStatus.textContent = "Use quantidades inteiras dentro dos limites indicados (1 para cada grupo essencial).";
    return;
  }
  const rules = mealRulesFromForm();
  if (!Object.values(rules.activeTypes).some(Boolean)) {
    els.mealRulesStatus.textContent = "Ative ao menos uma refeição.";
    return;
  }
  if ((rules.activeTypes.morningSnack || rules.activeTypes.afternoonSnack) && !rules.counts.fruits) {
    els.mealRulesStatus.textContent = "Defina ao menos uma fruta por lanche ativo.";
    return;
  }
  if ((rules.activeTypes.lunch || rules.activeTypes.dinner)
    && ![rules.counts.vegetables, rules.counts.proteins, rules.counts.greens, rules.counts.grains, rules.counts.beans].some(Boolean)) {
    els.mealRulesStatus.textContent = "Defina ao menos um ingrediente para almoço e jantar.";
    return;
  }
  state.mealRules = { ...MealMenu.normalizeRules(rules), updatedAt: new Date().toISOString(), synced: false };
  mealRulesEditing = false;
  saveState();
  renderMealRules();
  renderMealTypeOptions();
  renderWeeklyShopping();
  if (els.mealSheet.getAttribute("aria-hidden") === "false") renderMealSuggestions();
  syncMealRulesToSheet();
}

async function loadMealRulesFromSheet() {
  if (!SHEETS_WEB_APP_URL) return;
  const babyName = state.babyName || "Bebê";
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=mealRules&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}&babyName=${encodeURIComponent(babyName)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok || !("rules" in result)) throw new Error(result.error || "Atualize o Apps Script para compartilhar as regras.");
    if (state.mealRules && !state.mealRules.synced) return;
    const remote = result.rules ? { ...MealMenu.normalizeRules(result.rules), updatedAt: result.rules.updatedAt || "", synced: true } : null;
    if (JSON.stringify(state.mealRules) === JSON.stringify(remote)) return;
    state.mealRules = remote;
    saveState();
    if (!mealRulesEditing) renderMealRules();
    renderMealTypeOptions();
    renderWeeklyShopping();
    if (els.mealSheet.getAttribute("aria-hidden") === "false") renderMealSuggestions();
  } catch (error) {
    els.mealRulesStatus.textContent = `Não foi possível conferir as regras na planilha: ${error.message}`;
  }
}

async function syncMealRulesToSheet() {
  const rules = state.mealRules;
  if (!SHEETS_WEB_APP_URL || !rules || rules.synced) return;
  if (mealRulesSyncPromise) return mealRulesSyncPromise;
  mealRulesSyncPromise = sendMealRulesToSheet(rules).finally(() => {
    mealRulesSyncPromise = null;
    if (state.mealRules && !state.mealRules.synced && state.mealRules.updatedAt !== rules.updatedAt) syncMealRulesToSheet();
  });
  return mealRulesSyncPromise;
}

async function sendMealRulesToSheet(rules) {
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "saveMealRules", babyName: state.babyName || "Bebê", rules })
    });
    const result = await response.json();
    if (!result.ok || !result.rules) throw new Error(result.error || "Atualize o Apps Script para compartilhar as regras.");
    if (state.mealRules?.updatedAt === rules.updatedAt) {
      state.mealRules = { ...MealMenu.normalizeRules(result.rules), updatedAt: result.rules.updatedAt || "", synced: true };
      saveState();
      if (!mealRulesEditing) renderMealRules();
      renderWeeklyShopping();
    }
  } catch (error) {
    els.mealRulesStatus.textContent = `Regras salvas neste aparelho, mas não sincronizadas: ${error.message}`;
  }
}

function currentWeeklyIngredients() {
  return state.weeklyIngredients?.weekStart === MealMenu.weekStart(new Date())
    ? state.weeklyIngredients : null;
}

function renderWeeklyIngredients() {
  const week = MealMenu.weekStart(new Date());
  const end = new Date(`${week}T12:00:00`);
  end.setDate(end.getDate() + 6);
  els.weeklyIngredientsWeek.textContent = `Semana de ${new Date(`${week}T12:00:00`).toLocaleDateString("pt-BR")} a ${end.toLocaleDateString("pt-BR")}`;
  if (weeklyIngredientsEditing) return;
  const plan = currentWeeklyIngredients();
  [[els.weeklyFruits, "fruits"], [els.weeklyProteins, "proteins"],
    [els.weeklyVegetables, "vegetables"], [els.weeklyGreens, "greens"],
    [els.weeklyGrains, "grains"], [els.weeklyBeans, "beans"]]
    .forEach(([field, group]) => { field.value = (plan?.[group] || []).join(", "); });
  renderWeeklyIngredientEffects(false);
  renderWeeklyShopping();
  els.weeklyIngredientsStatus.textContent = plan
    ? plan.synced ? "Ingredientes sincronizados entre aparelhos." : "Ingredientes salvos neste aparelho; aguardando sincronização."
    : "Nenhum ingrediente cadastrado nesta semana.";
}

function weeklyIngredientsFromForm() {
  return {
    fruits: MealMenu.ingredients(els.weeklyFruits.value),
    proteins: MealMenu.ingredients(els.weeklyProteins.value),
    grains: MealMenu.ingredients(els.weeklyGrains.value),
    beans: MealMenu.ingredients(els.weeklyBeans.value),
    vegetables: MealMenu.ingredients(els.weeklyVegetables.value),
    greens: MealMenu.ingredients(els.weeklyGreens.value)
  };
}

function renderWeeklyShopping() {
  const coverage = MealMenu.shoppingCoverage(weeklyIngredientsFromForm(), currentMealRules());
  const gaps = coverage.filter((item) => item.needsVariety);
  els.weeklyShoppingCount.textContent = gaps.length ? `${gaps.length} para variar` : "fontes variadas cadastradas";
  els.weeklyShoppingList.innerHTML = coverage.map((item) => {
    const sources = item.sources.length ? item.sources.join(", ") : "nenhuma fonte cadastrada";
    const suggestions = item.needsVariety && item.suggestions.length
      ? item.suggestions.map(({ name, group }) => `<button type="button" class="weekly-shopping-add" data-shopping-name="${escapeAttribute(name)}" data-shopping-group="${group}">${escapeHtml(name)} · Comprei e salvar</button>`).join("")
      : item.needsVariety ? '<small>Sem outra opção compatível com as restrições cadastradas.</small>'
        : '<small>Já há opções para variar.</small>';
    return `<div class="weekly-shopping-row${item.needsVariety ? " is-missing" : ""}">
      <div><strong>${escapeHtml(item.nutrient)}</strong><small>Cadastrados: ${escapeHtml(sources)}</small></div>
      <div class="weekly-shopping-options">${suggestions}</div>
    </div>`;
  }).join("");
}

function handleWeeklyShoppingClick(event) {
  const button = event.target.closest("[data-shopping-name]");
  if (!button) return;
  const name = button.dataset.shoppingName;
  const group = button.dataset.shoppingGroup;
  const valid = MealMenu.shoppingCoverage(weeklyIngredientsFromForm(), currentMealRules())
    .some((item) => item.suggestions.some((option) => option.name === name && option.group === group));
  const fields = { fruits: els.weeklyFruits, proteins: els.weeklyProteins, grains: els.weeklyGrains,
    beans: els.weeklyBeans, vegetables: els.weeklyVegetables, greens: els.weeklyGreens };
  if (!valid || !fields[group]) return;
  const current = MealMenu.ingredients(fields[group].value);
  if (current.some((item) => MealMenu.foodKey(item) === MealMenu.foodKey(name))) return;
  if (current.length >= 20) {
    els.weeklyIngredientsStatus.textContent = "Esse grupo já tem 20 ingredientes. Remova um antes de acrescentar outro.";
    return;
  }
  fields[group].value = [...current, name].join(", ");
  weeklyIngredientsEditing = true;
  renderWeeklyIngredientEffects();
  saveWeeklyIngredientsFromForm();
}

function ingredientEffectsFromForm() {
  const effects = {};
  els.weeklyIngredientEffects.querySelectorAll("select[data-ingredient-key]").forEach((select) => {
    effects[select.dataset.ingredientKey] = select.value;
  });
  return effects;
}

function renderWeeklyIngredientEffects(keepCurrent = true) {
  const selected = { ...currentWeeklyIngredients()?.effects, ...(keepCurrent ? ingredientEffectsFromForm() : {}) };
  const groups = weeklyIngredientsFromForm();
  const visible = [groups.fruits, groups.proteins, groups.vegetables, groups.greens, groups.grains, groups.beans].flat();
  const names = [...new Set(visible.map((name) => MealMenu.ingredientKey(name)))];
  els.weeklyIngredientEffects.innerHTML = names.map((key) => {
    const label = visible.find((name) => MealMenu.ingredientKey(name) === key);
    const effect = selected[key] || "neutral";
    const safeKey = escapeHtml(key).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const safeLabel = escapeHtml(label).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    return `<label class="weekly-effect-row"><span>${escapeHtml(label)}</span><select data-ingredient-key="${safeKey}" aria-label="Efeito intestinal de ${safeLabel}"><option value="neutral"${effect === "neutral" ? " selected" : ""}>Neutro</option><option value="bind"${effect === "bind" ? " selected" : ""}>Prende</option><option value="loosen"${effect === "loosen" ? " selected" : ""}>Solta</option></select></label>`;
  }).join("");
}

function mealTypeLabel(value) {
  return { morningSnack: "Lanche da manhã", lunch: "Almoço", afternoonSnack: "Lanche da tarde", dinner: "Jantar" }[value] || "Alimentação";
}

function selectedMealOption() {
  return els.mealSuggestions.querySelector('input[name="mealSuggestion"]:checked')?.value || "";
}

function mealSuggestionContext(at) {
  const recentDiapers = (state.diapers || []).filter((diaper) => {
    const changedAt = new Date(diaper.at);
    return !Number.isNaN(changedAt.getTime()) &&
      changedAt <= at && at - changedAt <= 48 * 60 * 60 * 1000;
  });
  return {
    ageMonths: currentBabyAgeMonths(),
    history: state.meals || [],
    bowelPreference: recentDiapers.length && !recentDiapers.some(diaperHasPoop) ? "loosen" : ""
  };
}

function renderMealSuggestions() {
  const at = els.mealTime.value ? new Date(els.mealTime.value) : new Date();
  const mealType = els.mealType.value;
  const rules = currentMealRules();
  els.mealSuggestionsTitle.textContent = `Sugestões para ${mealTypeLabel(mealType).toLowerCase()}`;
  const suggestions = Number.isNaN(at.getTime()) ? [] : MealMenu.suggestions(state.weeklyIngredients, at, mealType, rules, mealSuggestionContext(at));
  els.mealSuggestions.innerHTML = suggestions.map((food, index) =>
    `<label class="meal-suggestion"><input type="radio" name="mealSuggestion" value="${index}"><span>${escapeHtml(food)}</span></label>`
  ).join("") + '<label class="meal-suggestion"><input type="radio" name="mealSuggestion" value="other"><span>Outros — escrever o que comeu</span></label>';
  if (!suggestions.length) els.mealSuggestions.querySelector('input[value="other"]').checked = true;
  els.mealOtherField.hidden = suggestions.length > 0;
  const rotation = suggestions.length && rules.rotateEffects ? `Nesta data, a ordem prioriza o que você marcou como “${MealMenu.preferredEffect(at, rules) === "loosen" ? "solta" : "prende"}”, quando disponível. ` : "";
  const plan = MealMenu.normalize(state.weeklyIngredients);
  const missing = [];
  [["vegetables", "legumes"], ["proteins", "proteínas"], ["greens", "vegetais verdes"],
    ["grains", "grãos/tubérculos"], ["beans", "feijões/leguminosas"]]
    .forEach(([group, label]) => {
      if (rules.counts[group] > plan[group].length) missing.push(`${rules.counts[group]} ${label}`);
    });
  const restrictionHint = rules.restrictedFoods.length ? "Confira também os alimentos restritos ou ainda não liberados nas regras do perfil." : "";
  els.mealSuggestionsHint.textContent = rotation + (suggestions.length === 3 ? "Escolha uma opção ou escreva em Outros."
    : suggestions.length ? "Há poucas combinações possíveis nesta semana; cadastre mais ingredientes para ver três opções."
      : mealType === "morningSnack" || mealType === "afternoonSnack" ? `Cadastre ${rules.counts.fruits} fruta(s) liberada(s) da semana para receber sugestões de lanche. ${restrictionHint}`
        : `Para sugerir ${mealType === "dinner" ? "o jantar" : "o almoço"}, cadastre ${missing.join(", ") || "ingredientes liberados dos quatro grupos para a semana escolhida"}. ${restrictionHint}`);
}

function saveWeeklyIngredientsFromForm() {
  const weekStart = MealMenu.weekStart(new Date());
  const plan = {
    weekStart, babyName: state.babyName || "Bebê", updatedAt: new Date().toISOString(), synced: false,
    ...weeklyIngredientsFromForm(),
    effects: ingredientEffectsFromForm()
  };
  if (![plan.fruits, plan.proteins, plan.vegetables, plan.greens, plan.grains, plan.beans].some((items) => items.length)) {
    els.weeklyIngredientsStatus.textContent = "Informe ao menos um ingrediente.";
    return;
  }
  state.weeklyIngredients = plan;
  weeklyIngredientsEditing = false;
  saveState();
  renderWeeklyIngredients();
  if (els.mealSheet.getAttribute("aria-hidden") === "false") renderMealSuggestions();
  syncWeeklyIngredientsToSheet();
}

async function loadWeeklyIngredientsFromSheet() {
  if (!SHEETS_WEB_APP_URL) return;
  const weekStart = MealMenu.weekStart(new Date());
  const babyName = state.babyName || "Bebê";
  try {
    const url = `${SHEETS_WEB_APP_URL}?action=weeklyIngredients&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}&weekStart=${encodeURIComponent(weekStart)}&babyName=${encodeURIComponent(babyName)}`;
    const result = await fetchSheetJson(url);
    if (!result.ok || !("plan" in result)) throw new Error(result.error || "Atualize o Apps Script para compartilhar os ingredientes.");
    if (state.weeklyIngredients?.weekStart === weekStart && !state.weeklyIngredients.synced) return;
    const remotePlan = result.plan ? { ...MealMenu.normalize(result.plan), babyName, synced: true } : null;
    if (JSON.stringify(state.weeklyIngredients) === JSON.stringify(remotePlan)) return;
    state.weeklyIngredients = remotePlan;
    saveState();
    if (!weeklyIngredientsEditing) renderWeeklyIngredients();
    if (els.mealSheet.getAttribute("aria-hidden") === "false") renderMealSuggestions();
  } catch (error) {
    els.weeklyIngredientsStatus.textContent = `Não foi possível conferir os ingredientes na planilha: ${error.message}`;
  }
}

async function syncWeeklyIngredientsToSheet() {
  const plan = currentWeeklyIngredients();
  if (!SHEETS_WEB_APP_URL || !plan || plan.synced) return;
  if (weeklyIngredientsSyncPromise) return weeklyIngredientsSyncPromise;
  weeklyIngredientsSyncPromise = sendWeeklyIngredientsToSheet(plan).finally(() => {
    weeklyIngredientsSyncPromise = null;
    if (currentWeeklyIngredients() && !currentWeeklyIngredients().synced && currentWeeklyIngredients().updatedAt !== plan.updatedAt) {
      syncWeeklyIngredientsToSheet();
    }
  });
  return weeklyIngredientsSyncPromise;
}

async function sendWeeklyIngredientsToSheet(plan) {
  const revision = plan.updatedAt;
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "saveWeeklyIngredients", ...plan })
    });
    const result = await response.json();
    if (!result.ok || !result.plan) throw new Error(result.error || "Atualize o Apps Script para compartilhar os ingredientes.");
    if (state.weeklyIngredients?.updatedAt === revision) {
      state.weeklyIngredients = { ...MealMenu.normalize(result.plan), babyName: plan.babyName, synced: true };
      saveState();
      if (!weeklyIngredientsEditing) renderWeeklyIngredients();
    }
  } catch (error) {
    els.weeklyIngredientsStatus.textContent = `Salvo neste aparelho, mas não sincronizado: ${error.message}`;
  }
}

function toggleMealSheet(open) {
  setSheetOpen(els.mealSheet, open);
}

function togglePumpingSheet(open) {
  if (open) {
    hydratePumpingForm();
    const suggested = PumpingCalculations.suggestedSide(state.feedings, state.pumpings, state.pumpingPlan);
    selectPumpingSide(suggested === "both" ? "both" : suggested);
    if (els.pumpingTime) els.pumpingTime.value = "";
    if (els.pumpingAmount) els.pumpingAmount.value = "";
    if (els.pumpingError) els.pumpingError.textContent = "";
    togglePumpingUsePanel(false);
    els.pumpingUseStatus.textContent = "";
    renderPumping();
  }
  setSheetOpen(els.pumpingSheet, open);
}

function hydratePumpingForm() {
  const plan = state.pumpingPlan || defaultState.pumpingPlan;
  els.pumpingActive.checked = pumpingPlanIsActive();
  els.pumpingTargetAt.value = plan.targetAt ? toDateTimeLocalValue(new Date(plan.targetAt)) : "";
  els.pumpingCoverageHours.value = String(plan.coverageHours || 8);
  els.pumpingMlPerFeeding.value = String(plan.mlPerFeeding || 150);
  els.pumpingInitialStored.value = String(plan.initialStoredMl || 0);
}

function selectPumpingSide(side) {
  selectedPumpingSide = ["left", "right", "both"].includes(side) ? side : "left";
  document.querySelectorAll("[data-pumping-side]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.pumpingSide === selectedPumpingSide);
  });
}

function savePumpingPlan() {
  const target = els.pumpingTargetAt.value ? new Date(els.pumpingTargetAt.value) : null;
  if (els.pumpingActive.checked && (!target || Number.isNaN(target.getTime()) || target <= new Date())) {
    els.pumpingError.textContent = "Para ativar, informe uma data futura para usar o leite.";
    return;
  }
  const wasActive = pumpingPlanIsActive();
  state.pumpingPlan = {
    ...state.pumpingPlan,
    active: Boolean(els.pumpingActive.checked),
    targetAt: target ? target.toISOString() : "",
    coverageHours: Math.min(24, Math.max(1, Number(els.pumpingCoverageHours.value) || 8)),
    mlPerFeeding: Math.min(500, Math.max(10, Number(els.pumpingMlPerFeeding.value) || 150)),
    initialStoredMl: Math.max(0, Number(els.pumpingInitialStored.value) || 0),
    preferredSide: "left",
    startedAt: state.pumpingPlan?.startedAt || (!wasActive && els.pumpingActive.checked ? new Date().toISOString() : null),
    updatedAt: new Date().toISOString(),
    synced: false
  };
  saveState();
  syncPumpingPlanToSheet();
  scheduleCurrentNotifications();
  render();
  hydratePumpingForm();
  els.pumpingError.textContent = state.pumpingPlan.active ? "Plano ativo e cálculo atualizado." : "Plano salvo como inativo.";
}

function savePumping() {
  const amountMl = Math.round(Number(els.pumpingAmount.value) || 0);
  const at = els.pumpingTime.value ? new Date(els.pumpingTime.value) : new Date();
  if (amountMl < 1 || amountMl > 1000) {
    els.pumpingError.textContent = "Informe uma quantidade entre 1 e 1000 ml.";
    return;
  }
  if (Number.isNaN(at.getTime()) || at > new Date()) {
    els.pumpingError.textContent = "O horário do registro é inválido.";
    return;
  }
  const record = {
    id: `pump-${at.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    babyName: state.babyName || "",
    babyAge: currentBabyAgeMonths(),
    at: at.toISOString(),
    side: selectedPumpingSide,
    amountMl,
    note: "",
    synced: false
  };
  state.pumpings.unshift(record);
  state.pumpings = state.pumpings.sort((a, b) => new Date(b.at) - new Date(a.at));
  saveState();
  syncPumpingToSheet(record);
  scheduleCurrentNotifications();
  els.pumpingAmount.value = "";
  els.pumpingTime.value = "";
  els.pumpingError.textContent = `${amountMl} ml registrados no peito ${selectedPumpingSide === "left" ? "esquerdo" : selectedPumpingSide === "right" ? "direito" : "em ambos"}.`;
  render();
}

function availablePumpingStockAt(at) {
  return stockInventoryAt(at).availableMl;
}

function togglePumpingUsePanel(open) {
  els.pumpingUsePanel.hidden = !open;
  els.openPumpingUse.setAttribute("aria-expanded", String(open));
  els.openPumpingUse.textContent = open ? "Fechar" : "Usar leite";
  if (open) {
    renderPumpingUseControls();
    els.pumpingUsePanel.scrollIntoView({ block: "nearest", behavior: "smooth" });
  } else {
    els.pumpingUseTimeWrap.hidden = true;
    els.changePumpingUseTime.setAttribute("aria-expanded", "false");
    els.changePumpingUseTime.textContent = "Alterar";
    els.pumpingUseTime.value = "";
    els.pumpingUseAmount.value = "";
    els.pumpingUseError.textContent = "";
    stockUseAllSelected = false;
    renderPumpingUseControls();
  }
}

function togglePumpingUseTime() {
  const open = els.pumpingUseTimeWrap.hidden;
  els.pumpingUseTimeWrap.hidden = !open;
  els.changePumpingUseTime.setAttribute("aria-expanded", String(open));
  els.changePumpingUseTime.textContent = open ? "Usar agora" : "Alterar";
  if (open) {
    els.pumpingUseTime.value = toDateTimeLocalValue(new Date());
    els.pumpingUseTime.scrollIntoView({ block: "center", behavior: "smooth" });
  } else {
    els.pumpingUseTime.value = "";
  }
  renderPumpingUseControls();
}

function handlePumpingUseChoice(event) {
  const step = event.target.closest("[data-use-step]");
  const preset = event.target.closest("[data-use-amount]");
  const all = event.target.closest("#useAllPumpingStock");
  if (!step && !preset && !all) return;
  const available = Math.floor(availablePumpingStockAt(new Date()));
  if (all) {
    stockUseAllSelected = true;
    els.pumpingUseAmount.value = available > 0 ? String(available) : "";
  } else {
    stockUseAllSelected = false;
    const current = Number(els.pumpingUseAmount.value) || 0;
    const chosen = step ? current + Number(step.dataset.useStep) : Number(preset.dataset.useAmount);
    els.pumpingUseAmount.value = String(Math.min(available, Math.max(0, chosen))) || "";
    if (els.pumpingUseAmount.value === "0") els.pumpingUseAmount.value = "";
  }
  renderPumpingUseControls();
}

function renderPumpingUseControls() {
  if (!els.pumpingUsePanel) return;
  const available = Math.floor(availablePumpingStockAt(new Date()));
  if (stockUseAllSelected && !pumpingUseInFlight) els.pumpingUseAmount.value = available > 0 ? String(available) : "";
  const amount = Number(els.pumpingUseAmount.value);
  const valid = Number.isInteger(amount) && amount >= 1 && amount <= available;
  els.pumpingAvailableMl.textContent = `${available} ml`;
  els.pumpingUseAmount.max = String(available);
  els.pumpingUseNowLabel.textContent = els.pumpingUseTime.value
    ? `Horário: ${new Date(els.pumpingUseTime.value).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}`
    : `Horário: Agora, ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
  els.pumpingUsePanel.querySelectorAll("[data-use-amount]").forEach((button) => {
    button.disabled = Number(button.dataset.useAmount) > available;
    button.classList.toggle("is-selected", !stockUseAllSelected && valid && amount === Number(button.dataset.useAmount));
  });
  els.useAllPumpingStock.disabled = available < 1;
  els.useAllPumpingStock.classList.toggle("is-selected", stockUseAllSelected && valid);
  els.savePumpingUse.disabled = !valid || pumpingUseInFlight;
  els.savePumpingUse.textContent = !valid ? "Escolha a quantidade" : stockUseAllSelected ? "Usar todo o estoque" : `Registrar uso de ${amount} ml`;
}

async function savePumpingUse(useAll) {
  if (pumpingUseInFlight || els.savePumpingUse.disabled) return;
  pumpingUseInFlight = true;
  els.savePumpingUse.disabled = true;
  els.useAllPumpingStock.disabled = true;
  try {
    const at = els.pumpingUseTime.value ? new Date(els.pumpingUseTime.value) : new Date();
    if (Number.isNaN(at.getTime()) || at > new Date()) {
      els.pumpingUseError.textContent = "Informe um horário válido que não esteja no futuro.";
      return;
    }
    if (SHEETS_WEB_APP_URL) {
      try { await withTimeout(loadPumpingsFromSheet({ deferRender: true }), 3500); } catch { /* mantém os registros locais */ }
    }
    const availableMl = Math.floor(Math.min(availablePumpingStockAt(at), availablePumpingStockAt(new Date())));
    const amountMl = useAll ? availableMl : Number(els.pumpingUseAmount.value);
    if (!Number.isInteger(amountMl) || amountMl < 1 || amountMl > availableMl) {
      els.pumpingUseError.textContent = availableMl
        ? `Informe entre 1 e ${availableMl} ml disponíveis nesse horário.`
        : "Não há leite disponível nesse horário para registrar o uso.";
      return;
    }
    if (useAll && !window.confirm(`Registrar o uso de todo o estoque disponível (${amountMl} ml)?`)) return;
    const record = {
      id: `pump-use-${at.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
      babyName: state.babyName || "",
      babyAge: currentBabyAgeMonths(),
      at: at.toISOString(),
      amountMl,
      synced: false
    };
    state.pumpingUses.unshift(record);
    state.pumpingUses.sort((a, b) => new Date(b.at) - new Date(a.at));
    saveState();
    await syncPumpingUseToSheet(record);
    scheduleCurrentNotifications();
    els.pumpingUseAmount.value = "";
    els.pumpingUseTime.value = "";
    stockUseAllSelected = false;
    render();
    const synced = state.pumpingUses.find((item) => item.id === record.id)?.synced;
    els.pumpingUseStatus.textContent = `${amountMl} ml utilizados. Disponível agora: ${Math.round(availablePumpingStockAt(new Date()))} ml.${synced ? "" : " Salvo neste aparelho; sincronização pendente."}`;
    els.pumpingUseError.textContent = "";
    togglePumpingUsePanel(false);
  } finally {
    pumpingUseInFlight = false;
    renderPumpingUseControls();
  }
}

async function removePumpingUseRecord(id) {
  const record = state.pumpingUses.find((item) => String(item.id) === String(id));
  if (!record) return;
  if (record.synced && !await deletePumpingUseFromSheet(id)) {
    els.pumpingUseStatus.textContent = "Não consegui excluir esse uso da planilha. Tente novamente com internet.";
    return;
  }
  state.pumpingUses = state.pumpingUses.filter((item) => String(item.id) !== String(id));
  saveState();
  scheduleCurrentNotifications();
  render();
  els.pumpingUseStatus.textContent = "Uso removido; o leite voltou ao estoque disponível.";
}

function removePumpingRecord(id) {
  const record = state.pumpings.find((item) => String(item.id) === String(id));
  if (!record) return;
  state.pumpings = state.pumpings.filter((item) => String(item.id) !== String(id));
  saveState();
  deletePumpingFromSheet(id);
  scheduleCurrentNotifications();
  render();
}

function openDiaperSheet() {
  els.diaperTime.value = "";
  showDiaperError("");
  selectDiaperType(selectedDiaperType || "pee");
  toggleDiaperSheet(true);
}

function medicationRoutineMinutes() {
  return calculateNightSuggestion(calculatePrediction()).start;
}

function medicationScheduleFor(plan, day = dateInputValue(new Date())) {
  return Medications.scheduledAt(plan, day, medicationRoutineMinutes());
}

function pendingMedicationRingMarkers(day, routineMinutes) {
  const span = minutesBetweenClock(currentRingStartMinutes, currentRingEndMinutes);
  const ringSpan = span < 60 ? 24 * 60 : span;
  return (state.medicationPlans || []).flatMap((plan) => {
    if ((state.medicationDoses || []).some((dose) => dose.id === Medications.doseId(plan.id, day))) return [];
    const scheduled = Medications.scheduledAt(plan, day, routineMinutes);
    if (!scheduled) return [];
    const time = scheduled.slice(11, 16);
    const at = Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
    if (minutesBetweenClock(currentRingStartMinutes, at) > ringSpan) return [];
    return [{ type: "medication", at, id: plan.id, name: plan.name, time }];
  });
}

function renderMedications() {
  if (!els.medicationToday) return;
  const today = dateInputValue(new Date());
  const plans = (state.medicationPlans || []).filter((plan) => Medications.activeOn(plan, today));
  els.medicationToday.innerHTML = plans.length ? plans.map((plan) => {
    const scheduled = medicationScheduleFor(plan, today);
    const dose = state.medicationDoses.find((item) => item.id === Medications.doseId(plan.id, today));
    return `<article class="medication-item"><div><strong>${escapeHtml(plan.name)}</strong><small>${scheduled ? `Lembrete ${escapeHtml(scheduled.slice(11, 16))}` : "Horário indisponível"}${plan.amount ? ` · ${escapeHtml(plan.amount)}` : ""}</small><small>${dose ? `Registrado às ${escapeHtml(timeLabel(new Date(dose.at)))}` : "Ainda não registrado"}</small></div><div class="medication-item-actions"><button type="button" data-medication-take="${escapeHtml(plan.id)}" ${dose ? "disabled" : ""}>${dose ? "Registrado" : "Registrar dose"}</button></div></article>`;
  }).join("") : '<p class="fineprint">Nenhum medicamento programado para hoje.</p>';
  const allPlans = [...(state.medicationPlans || [])].sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  els.medicationPlans.innerHTML = allPlans.length ? allPlans.map((plan) => `<article class="medication-item"><div><strong>${escapeHtml(plan.name)}</strong><small>${plan.scheduleType === "routine" ? "Início previsto da rotina noturna" : `Todos os dias às ${escapeHtml(plan.time || "--:--")}`} · ${escapeHtml(plan.startDate)}${plan.endDate ? ` até ${escapeHtml(plan.endDate)}` : ""}</small><small>${plan.active === false ? "Pausado" : "Ativo"}${plan.note ? ` · ${escapeHtml(plan.note)}` : ""}</small></div><div class="medication-item-actions"><button type="button" data-medication-edit="${escapeHtml(plan.id)}">Editar</button><button type="button" data-medication-toggle="${escapeHtml(plan.id)}">${plan.active === false ? "Ativar" : "Pausar"}</button></div></article>`).join("") : '<p class="fineprint">Nenhum medicamento cadastrado.</p>';
  const recentDoses = [...(state.medicationDoses || [])].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 14);
  els.medicationHistory.innerHTML = recentDoses.length ? recentDoses.map((dose) => `<article class="medication-item"><div><strong>${escapeHtml(dose.name || "Medicamento")}</strong><small>${escapeHtml(new Date(dose.at).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }))}${dose.amount ? ` · ${escapeHtml(dose.amount)}` : ""}</small></div></article>`).join("") : '<p class="fineprint">Nenhuma dose registrada.</p>';
}

function resetMedicationForm() {
  els.medicationForm.reset();
  els.medicationEditId.value = "";
  els.medicationStart.value = dateInputValue(new Date());
  els.medicationTimeWrap.hidden = false;
  els.medicationFormTitle.textContent = "Adicionar medicamento";
  els.cancelMedicationEdit.hidden = true;
  els.medicationMessage.textContent = "";
}

function saveMedicationPlan(event) {
  event.preventDefault();
  const name = els.medicationName.value.trim();
  const startDate = els.medicationStart.value;
  const endDate = els.medicationEnd.value;
  const scheduleType = els.medicationSchedule.value;
  if (!name || !startDate || (endDate && endDate < startDate) || (scheduleType === "fixed" && !els.medicationTime.value)) {
    els.medicationMessage.textContent = "Confira nome, horário e período.";
    return;
  }
  const existing = state.medicationPlans.find((item) => item.id === els.medicationEditId.value);
  const plan = {
    id: existing?.id || `med-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name, amount: els.medicationAmount.value.trim(), note: els.medicationNote.value.trim(),
    scheduleType, time: scheduleType === "fixed" ? els.medicationTime.value : "",
    startDate, endDate, active: existing?.active !== false,
    updatedAt: new Date().toISOString(), synced: false
  };
  state.medicationPlans = [plan, ...state.medicationPlans.filter((item) => item.id !== plan.id)];
  saveState();
  resetMedicationForm();
  els.medicationFormDetails.open = false;
  renderMedications();
  renderDayPlanner(calculatePrediction());
  scheduleCurrentNotifications();
  syncMedicationsToSheet();
  els.medicationMessage.textContent = "Lembrete salvo. A quantidade não é calculada pelo app.";
}

function handleMedicationAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const planId = button.dataset.medicationTake || button.dataset.medicationEdit || button.dataset.medicationToggle;
  const plan = state.medicationPlans.find((item) => item.id === planId);
  if (!plan) return;
  if (button.dataset.medicationEdit) {
    els.medicationEditId.value = plan.id;
    els.medicationName.value = plan.name;
    els.medicationAmount.value = plan.amount || "";
    els.medicationSchedule.value = plan.scheduleType;
    els.medicationTime.value = plan.time || "10:00";
    els.medicationTimeWrap.hidden = plan.scheduleType === "routine";
    els.medicationStart.value = plan.startDate;
    els.medicationEnd.value = plan.endDate || "";
    els.medicationNote.value = plan.note || "";
    els.medicationFormTitle.textContent = "Editar medicamento";
    els.cancelMedicationEdit.hidden = false;
    els.medicationFormDetails.open = true;
    els.medicationFormDetails.scrollIntoView({ block: "nearest" });
    return;
  }
  if (button.dataset.medicationToggle) {
    plan.active = plan.active === false;
    plan.updatedAt = new Date().toISOString();
    plan.synced = false;
    saveState();
    renderMedications();
    renderDayPlanner(calculatePrediction());
    scheduleCurrentNotifications();
    syncMedicationsToSheet();
    return;
  }
  const at = new Date();
  const day = dateInputValue(at);
  const id = Medications.doseId(plan.id, day);
  if (state.medicationDoses.some((dose) => dose.id === id)) return;
  state.medicationDoses.unshift({ id, planId: plan.id, name: plan.name, amount: plan.amount, at: at.toISOString(), synced: false });
  saveState();
  renderMedications();
  renderDayPlanner(calculatePrediction());
  scheduleCurrentNotifications();
  syncMedicationsToSheet();
  els.medicationMessage.textContent = `${plan.name}: dose registrada às ${timeLabel(at)}.`;
}

async function loadMedicationsFromSheet() {
  if (!SHEETS_WEB_APP_URL) return { count: 0, changed: false };
  try {
    const result = await fetchSheetJson(`${SHEETS_WEB_APP_URL}?action=listMedications&token=${encodeURIComponent(SHEETS_SHARED_TOKEN)}`);
    if (!result.ok || !Array.isArray(result.plans) || !Array.isArray(result.doses)) throw new Error(result.error || "Publique a nova versão do Apps Script.");
    const before = JSON.stringify([state.medicationPlans, state.medicationDoses]);
    const plans = new Map(state.medicationPlans.filter((plan) => !plan.synced).map((plan) => [plan.id, plan]));
    result.plans.forEach((plan) => {
      const local = plans.get(plan.id);
      if (!local || (local.updatedAt || "") < (plan.updatedAt || "")) plans.set(plan.id, { ...plan, synced: true });
    });
    state.medicationPlans = [...plans.values()];
    const doses = new Map(state.medicationDoses.filter((dose) => !dose.synced).map((dose) => [dose.id, dose]));
    result.doses.forEach((dose) => { if (dose.id && dose.at) doses.set(dose.id, { ...dose, synced: true }); });
    state.medicationDoses = [...doses.values()].sort((a, b) => new Date(b.at) - new Date(a.at));
    return { count: result.plans.length + result.doses.length, changed: before !== JSON.stringify([state.medicationPlans, state.medicationDoses]) };
  } catch (error) {
    return { count: 0, changed: false, error: `Medicamentos não sincronizados: ${error.message}` };
  }
}

async function syncPendingMedicationsToSheet() {
  if (state.medicationPlans.some((plan) => !plan.synced) || state.medicationDoses.some((dose) => !dose.synced)) await syncMedicationsToSheet();
}

async function syncMedicationsToSheet() {
  if (!SHEETS_WEB_APP_URL) return;
  const plans = state.medicationPlans.filter((plan) => !plan.synced);
  const doses = state.medicationDoses.filter((dose) => !dose.synced);
  if (!plans.length && !doses.length) return;
  const sentPlanVersions = new Map(plans.map((plan) => [plan.id, plan.updatedAt]));
  try {
    const response = await fetch(SHEETS_WEB_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: SHEETS_SHARED_TOKEN, action: "saveMedications", plans, doses }) });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Falha ao salvar medicamentos.");
    if (!Array.isArray(result.savedPlans) || !Array.isArray(result.savedDoses)) throw new Error("Publique a nova versão do Apps Script para sincronizar medicamentos.");
    const savedPlans = new Set(result.savedPlans || []);
    const savedDoses = new Set(result.savedDoses || []);
    state.medicationPlans.forEach((plan) => { if (savedPlans.has(plan.id) && sentPlanVersions.get(plan.id) === plan.updatedAt) plan.synced = true; });
    state.medicationDoses.forEach((dose) => { if (savedDoses.has(dose.id)) dose.synced = true; });
    saveState();
  } catch (error) {
    els.medicationMessage.textContent = `Salvo neste aparelho; sincronização pendente: ${error.message}`;
  }
}

function toggleDiaperSheet(open) {
  setSheetOpen(els.diaperSheet, open);
}

function openTummyTimeSheet() {
  if (!els.tummyTimeSheet) return;
  if (els.tummyTimeAt) els.tummyTimeAt.value = "";
  if (els.tummyTimeDuration) els.tummyTimeDuration.value = "10";
  toggleTummyTimeSheet(true);
}

function toggleTummyTimeSheet(open) {
  setSheetOpen(els.tummyTimeSheet, open);
}

function handleDiaperTypeClick(event) {
  const button = event.target.closest("[data-diaper-type]");
  if (!button) return;
  selectDiaperType(button.dataset.diaperType);
}

function selectDiaperType(type) {
  selectedDiaperType = diaperTypeKey(type) || "pee";
  document.querySelectorAll("[data-diaper-type]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.diaperType === selectedDiaperType);
  });
}

function renderFeedingTypeOptions() {
  const current = els.feedingType.value;
  const options = availableFeedingTypes();
  els.feedingTypeGroup.innerHTML = options
    .map((option) => `
      <button class="side-option feed-type-option" type="button" data-feed-type="${option.value}">
        ${option.label}
      </button>
    `)
    .join("");
  selectFeedingType(options.some((option) => option.value === current) ? current : options[0].value);
}

function handleFeedingTypeClick(event) {
  const button = event.target.closest("[data-feed-type]");
  if (!button) return;
  selectFeedingType(button.dataset.feedType);
}

function selectFeedingType(type) {
  els.feedingType.value = type || "breast";
  document.querySelectorAll("[data-feed-type]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.feedType === els.feedingType.value);
  });
  updateFeedingSideVisibility();
}

function selectFeedSide(side) {
  selectedFeedSide = side || "left";
  document.querySelectorAll("[data-feed-side]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.feedSide === selectedFeedSide);
  });
  updateFeedingSideVisibility();
}

function updateFeedingSideVisibility() {
  const isBreast = els.feedingType.value === "breast";
  els.feedingSideGroup.hidden = !isBreast;
  els.feedingPumpOtherOption.hidden = !isBreast || !["left", "right"].includes(selectedFeedSide);
  if (els.feedingPumpOtherOption.hidden) els.feedingPumpOtherSide.checked = false;
}

function saveFeeding() {
  if (els.saveFeeding.disabled) return;
  els.saveFeeding.disabled = true;
  const fedAt = els.feedingTime.value ? new Date(els.feedingTime.value) : new Date();
  if (Number.isNaN(fedAt.getTime())) {
    showFeedingError("Horario da mamada invalido.");
    els.saveFeeding.disabled = false;
    return;
  }

  if (fedAt > new Date()) {
    showFeedingError("O horario da mamada nao pode ser no futuro.");
    els.saveFeeding.disabled = false;
    return;
  }

  const type = els.feedingType.value || "breast";
  const feeding = createFeedingRecord(fedAt, type, selectedFeedSide, els.feedingNote.value.trim(), els.feedingPumpOtherSide.checked);
  const added = addFeedingRecord(feeding);
  if (added && feeding.pumpOtherSide && Date.now() - fedAt.getTime() <= 10 * 60000) {
    notifyImmediatePumpingOpportunity(feeding);
  }
  toggleFeedingSheet(false);
  els.saveFeeding.disabled = false;
  render();
}

function showFeedingError(message) {
  els.feedingError.textContent = message;
}

function saveDiaper() {
  if (els.saveDiaper.disabled) return;
  els.saveDiaper.disabled = true;
  const changedAt = els.diaperTime.value ? new Date(els.diaperTime.value) : new Date();
  if (Number.isNaN(changedAt.getTime())) {
    showDiaperError("Horário da troca inválido.");
    els.saveDiaper.disabled = false;
    return;
  }

  if (changedAt > new Date()) {
    showDiaperError("O horário da troca não pode ser no futuro.");
    els.saveDiaper.disabled = false;
    return;
  }

  addDiaperRecord(createDiaperRecord(changedAt, selectedDiaperType));
  toggleDiaperSheet(false);
  els.saveDiaper.disabled = false;
  render();
}

function saveTummyTime() {
  if (!els.saveTummyTime || els.saveTummyTime.disabled) return;
  els.saveTummyTime.disabled = true;
  const startedAt = els.tummyTimeAt?.value ? new Date(els.tummyTimeAt.value) : new Date();
  const duration = Number(els.tummyTimeDuration?.value || 10);

  if (Number.isNaN(startedAt.getTime()) || startedAt > new Date()) {
    setHint("Horario do tummy time invalido.");
    els.saveTummyTime.disabled = false;
    return;
  }
  if (!Number.isFinite(duration) || duration <= 0) {
    setHint("Informe a duracao do tummy time em minutos.");
    els.saveTummyTime.disabled = false;
    return;
  }

  addTummyTimeRecord(createTummyTimeRecord(startedAt, duration));
  toggleTummyTimeSheet(false);
  els.saveTummyTime.disabled = false;
}

function showDiaperError(message) {
  els.diaperError.textContent = message;
}

function selectManualMood(mood) {
  manualMood = mood || "";
  document.querySelectorAll("[data-manual-mood]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.manualMood === manualMood);
  });
}

function showManualError(message) {
  els.manualNapError.textContent = message;
}

function moodLabel(mood) {
  const labels = {
    happy: "Bem humorado",
    neutral: "Neutro",
    upset: "Mau humorado"
  };
  return labels[mood] || "Sem humor";
}

function moodKeyFromLabel(value) {
  const normalized = String(value || "").toLowerCase();
  if (normalized.includes("bem")) return "happy";
  if (normalized.includes("neutro")) return "neutral";
  if (normalized.includes("mau")) return "upset";
  return "";
}

function currentBabyAgeMonths() {
  if (state.babyBirthDate) {
    return ageMonthsFromBirthDate(state.babyBirthDate);
  }

  return Number.isFinite(Number(state.babyAge)) ? clamp(Number(state.babyAge), 0, 36) : 0;
}

function applyVerifiedLiviaBirthDate(profile) {
  if (profile.liviaBirthDateVerified20260928) return false;
  const names = [profile.babyName, profile.naps?.[0]?.babyName, profile.nights?.[0]?.babyName];
  const isLivia = names.some((name) => String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase() === "livia");
  if (!isLivia) return false;
  profile.babyBirthDate = LIVIA_VERIFIED_BIRTH_DATE;
  profile.babyAge = ageMonthsFromBirthDate(LIVIA_VERIFIED_BIRTH_DATE);
  profile.liviaBirthDateVerified20260928 = true;
  return true;
}

function saveMeal() {
  if (els.saveMeal.disabled) return;
  const choice = selectedMealOption();
  const suggestionTime = els.mealTime.value ? new Date(els.mealTime.value) : new Date();
  const suggestions = MealMenu.suggestions(state.weeklyIngredients, suggestionTime, els.mealType.value, currentMealRules(), mealSuggestionContext(suggestionTime));
  const food = choice === "other" ? els.mealFood.value.trim().replace(/\s+/g, " ")
    : choice === "" ? "" : suggestions[Number(choice)] || "";
  const at = els.mealTime.value ? new Date(els.mealTime.value) : new Date();
  if (!food) {
    els.mealError.textContent = choice ? "Informe o que ela comeu." : "Escolha uma opção ou marque Outros.";
    if (choice === "other") els.mealFood.focus();
    return;
  }
  if (Number.isNaN(at.getTime()) || at > new Date()) {
    els.mealError.textContent = "Informe um horário válido, que não esteja no futuro.";
    return;
  }
  els.saveMeal.disabled = true;
  addMealRecord(createMealRecord(at, food, els.mealWater.checked, els.mealType.value));
  toggleMealSheet(false);
  els.saveMeal.disabled = false;
  render();
}

function ageMonthsFromBirthDate(value) {
  const normalized = normalizeDateInputValue(value);
  if (!normalized) return Number.isFinite(Number(state.babyAge)) ? clamp(Number(state.babyAge), 0, 36) : 0;
  const months = BabyAge.completedMonths(normalized);
  return months === null ? 0 : clamp(months, 0, 36);
}

function normalizeDateInputValue(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return dateInputValue(value);
  }

  const text = String(value);
  const match = text.match(/(\d{4})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : "";
}

function normalizedFeedingOptions() {
  return {
    breast: state.feedingOptions?.breast !== false,
    bottle: state.feedingOptions?.bottle !== false,
    formula: state.feedingOptions?.formula !== false
  };
}

function inferredFeedingOptions() {
  const recentTypes = new Set(
    dedupeFeedings(state.feedings || [])
      .sort((a, b) => new Date(b.at) - new Date(a.at))
      .slice(0, 20)
      .map((feeding) => feeding.type || "breast")
  );

  if (!recentTypes.size) return normalizedFeedingOptions();

  return {
    breast: recentTypes.has("breast"),
    bottle: recentTypes.has("bottle"),
    formula: recentTypes.has("formula")
  };
}

function availableFeedingTypes() {
  const options = inferredFeedingOptions();
  const types = [];
  if (options.breast) types.push({ value: "breast", label: "Leite materno" });
  if (options.bottle) types.push({ value: "bottle", label: "Mamadeira" });
  if (options.formula) types.push({ value: "formula", label: "Fórmula" });
  return types.length ? types : [{ value: "breast", label: "Leite materno" }];
}

function feedingLabel(feeding) {
  const labels = {
    breast: "Leite materno",
    bottle: "Mamadeira",
    formula: "Fórmula"
  };
  return labels[feeding.type] || "Mamada";
}

function feedingSideLabel(side) {
  const labels = {
    left: "Esquerdo",
    right: "Direito",
    both: "Ambos"
  };
  return labels[side] || "-";
}

function feedingPumpOtherSideValue(value) {
  if (value === true) return true;
  const normalized = String(value || "").trim().toLowerCase();
  return normalized === "true" || normalized === "sim" || normalized === "1";
}

function feedingIdentity(feeding) {
  return feeding.id || `${feeding.at}|${feeding.type}|${feeding.side || ""}|${feeding.note || ""}`;
}

function feedingSignature(feeding) {
  const date = new Date(feeding.at);
  const minuteKey = Number.isNaN(date.getTime())
    ? String(feeding.at || "")
    : `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
  return [
    minuteKey,
    feeding.type || "breast",
    feeding.side || "",
    String(feeding.note || "").trim().toLowerCase()
  ].join("|");
}

function dedupeFeedings(feedings) {
  const bySignature = new Map();

  feedings.forEach((feeding) => {
    const signature = feedingSignature(feeding);
    const current = bySignature.get(signature);
    if (!current) {
      bySignature.set(signature, feeding);
      return;
    }

    if (!current.synced && feeding.synced) {
      bySignature.set(signature, feeding);
      return;
    }

    const currentTime = new Date(current.at).getTime();
    const candidateTime = new Date(feeding.at).getTime();
    if (!feeding.synced && current.synced) return;
    if (Number.isFinite(candidateTime) && (!Number.isFinite(currentTime) || candidateTime > currentTime)) {
      bySignature.set(signature, feeding);
    }
  });

  return Array.from(bySignature.values());
}

function feedingCollectionSignature(feedings = []) {
  return dedupeFeedings(feedings)
    .map((feeding) => [
      feeding.id || feedingIdentity(feeding),
      feeding.at || "",
      feeding.type || "",
      feeding.side || "",
      feeding.note || "",
      feeding.pumpOtherSide ? "1" : "0",
      feeding.synced ? "1" : "0"
    ].join("|"))
    .sort()
    .join(";");
}

function diaperTypeKey(value) {
  const text = String(value || "").toLowerCase();
  const hasPee = text.includes("pee") || text.includes("xixi");
  const hasBomb = text.includes("bomba") || text.includes("bomb");
  const hasPoop = text.includes("poop") || text.includes("cocô") || text.includes("coco");
  if (text.includes("both") || (hasPee && hasPoop)) return "both";
  if (hasBomb && hasPoop) return "poop-bomb";
  if (hasPoop) return "poop";
  return "pee";
}

function mealCollectionSignature(meals = []) {
  return meals.map((meal) => [meal.id, meal.at, meal.food, meal.water ? "1" : "0", meal.mealType || "", meal.synced ? "1" : "0"].join("|"))
    .sort().join(";");
}

function diaperTypeLabel(value) {
  const type = diaperTypeKey(value);
  if (type === "both") return "Xixi e cocô";
  if (type === "poop-bomb") return "Cocô bomba";
  if (type === "poop") return "Cocô";
  return "Xixi";
}

function diaperHasPoop(diaper) {
  return ["poop", "poop-bomb", "both"].includes(diaperTypeKey(diaper?.diaperType || diaper?.type || diaper));
}

function diaperIdentity(diaper) {
  return diaper.id || `${diaper.at}|${diaper.type || ""}`;
}

function diaperSignature(diaper) {
  const date = new Date(diaper.at);
  const minuteKey = Number.isNaN(date.getTime())
    ? String(diaper.at || "")
    : `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
  return [minuteKey, diaperTypeKey(diaper.type)].join("|");
}

function dedupeDiapers(diapers = []) {
  const bySignature = new Map();
  diapers.forEach((diaper) => {
    if (!diaper || Number.isNaN(new Date(diaper.at).getTime())) return;
    const normalized = {
      ...diaper,
      type: diaperTypeKey(diaper.type),
      id: diaper.id || `diaper-legacy-${Math.abs(hashString(diaperIdentity(diaper)))}`,
      synced: Boolean(diaper.synced)
    };
    const signature = diaperSignature(normalized);
    const current = bySignature.get(signature);
    if (!current || (!current.synced && normalized.synced)) {
      bySignature.set(signature, normalized);
    }
  });
  return Array.from(bySignature.values());
}

function tummyTimeIdentity(item) {
  return item.id || `${item.at}|${item.duration || ""}`;
}

function tummyTimeSignature(item) {
  const date = new Date(item.at);
  const minuteKey = Number.isNaN(date.getTime())
    ? String(item.at || "")
    : `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
  return [minuteKey, Math.round(Number(item.duration) || 0)].join("|");
}

function dedupeTummyTimes(items = []) {
  const bySignature = new Map();
  items.forEach((item) => {
    if (!item || Number.isNaN(new Date(item.at).getTime())) return;
    const normalized = {
      ...item,
      id: item.id || `tummy-legacy-${Math.abs(hashString(tummyTimeIdentity(item)))}`,
      duration: clamp(Math.round(Number(item.duration) || 0), 1, 120),
      synced: Boolean(item.synced)
    };
    const signature = tummyTimeSignature(normalized);
    const current = bySignature.get(signature);
    if (!current || (!current.synced && normalized.synced)) {
      bySignature.set(signature, normalized);
    }
  });
  return Array.from(bySignature.values());
}

function timeToMinutes(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function safeTimeToMinutes(value, fallback) {
  value = normalizeTimeField(value);
  if (typeof value !== "string" || !value.includes(":")) return fallback;
  const [hours, minutes] = value.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return fallback;
  return clamp(hours * 60 + minutes, 0, 23 * 60 + 59);
}

function normalizeTimeField(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return minutesToTime(dateToDayMinutes(value));
  }

  const text = String(value);
  if (/^1899-12-(30|31)/.test(text)) return "";

  const isoTime = text.match(/T(\d{2}):(\d{2})/);
  if (isoTime) return `${isoTime[1]}:${isoTime[2]}`;

  const plainTime = text.match(/(\d{1,2}):(\d{2})/);
  if (plainTime) return `${String(Number(plainTime[1])).padStart(2, "0")}:${plainTime[2]}`;

  return text;
}

function nowMinutes() {
  const date = new Date();
  return date.getHours() * 60 + date.getMinutes();
}

function minutesToTime(totalMinutes) {
  const minutes = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function formatDuration(minutes) {
  minutes = Math.max(0, Math.round(Number(minutes) || 0));
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h${String(rest).padStart(2, "0")}` : `${hours}h`;
}

function formatRingDuration(minutes) {
  minutes = Math.max(0, Math.round(Number(minutes) || 0));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${String(rest).padStart(2, "0")}min` : `${hours}h`;
}

function formatFeedingAge(feeding) {
  return formatRecordAge(feeding.at);
}

function formatRecordAge(at) {
  const recordedAt = new Date(at).getTime();
  const minutes = Number.isFinite(recordedAt)
    ? Math.max(0, Math.floor((Date.now() - recordedAt) / 60000))
    : 0;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${String(hours).padStart(2, "0")}h${String(rest).padStart(2, "0")} min`;
}

function minutesSinceDate(value) {
  const time = new Date(value).getTime();
  return Number.isFinite(time) ? Math.max(0, Math.floor((Date.now() - time) / 60000)) : 0;
}

function activeNapGoalMinutes() {
  const sharedGoal = normalizeNapGoalDuration(state.activeNapGoalDuration);
  if (sharedGoal) return sharedGoal;
  const activeStart = state.activeNapStart ? new Date(state.activeNapStart) : null;
  const nightPlan = activeStart ? activeNapNightProtectionPlan(activeStart) : null;
  return nightPlan?.goal || napGoalMinutesForIndex(napsToday().length + 1);
}

function normalizeNapGoalDuration(value) {
  const minutes = Math.round(Number(value) || 0);
  return minutes > 0 ? clamp(minutes, 10, 240) : 0;
}

function activeSessionNapGoalDuration(session) {
  const direct = normalizeNapGoalDuration(session?.napGoalDuration);
  if (direct) return direct;
  const metadata = (Array.isArray(session?.awakenings) ? session.awakenings : [])
    .find((item) => normalizeNapGoalDuration(item?.napGoalDuration));
  return normalizeNapGoalDuration(metadata?.napGoalDuration);
}

function activeNapNightProtectionPlan(startedAt) {
  if (!(startedAt instanceof Date) || Number.isNaN(startedAt.getTime()) || state.activeNightStart) return null;
  const startedMinutes = dateToDayMinutes(startedAt);
  const desiredBedtime = safeTimeToMinutes(state.bedtime, 20 * 60);
  const minutesToBed = minutesBetweenClock(startedMinutes, desiredBedtime);
  if (minutesToBed > 5 * 60) return null;

  const napIndex = napsToday().length + 1;
  const likelyLastNap = napIndex >= plannedNapCount() || startedMinutes >= 16 * 60 || minutesToBed <= 4 * 60;
  if (!likelyLastNap) return null;

  const finalWindow = finalWakeWindowBeforeNight();
  const desiredBedtimeAbsolute = startedMinutes + minutesToBed;
  const latestWakeForDesiredBedtime = desiredBedtimeAbsolute - finalWindow;
  const rawGoal = latestWakeForDesiredBedtime - startedMinutes;
  const regularGoal = napGoalMinutesForIndex(napIndex);
  const goals = sleepGoalsForAge(currentBabyAgeMonths());
  const completedDaySleep = dayNapSleepMinutes();
  const daySleepDeficit = Math.max(0, Math.round((goals.day || 0) - completedDaySleep));
  const recoveryGoal = Math.max(regularGoal, Math.min(rawGoal, daySleepDeficit || regularGoal));
  const goal = rawGoal <= 0 ? 15 : clamp(recoveryGoal, 15, Math.max(regularGoal, rawGoal));
  const elapsed = activeNapElapsedMinutes(startedAt);
  const projectedWake = startedMinutes + Math.max(goal, elapsed);
  const pressureBasedBedtime = projectedWake + finalWindow;
  const maxDelay = 2 * 60;
  const bedtimeAbsolute = Math.min(Math.max(desiredBedtimeAbsolute, pressureBasedBedtime), desiredBedtimeAbsolute + maxDelay);
  const bedtime = normalizeDayMinutes(bedtimeAbsolute);
  const routineStart = normalizeDayMinutes(bedtimeAbsolute - EVENING_ROUTINE_MINUTES);
  const latestWake = normalizeDayMinutes(bedtimeAbsolute - finalWindow);
  const delayFromDesired = Math.max(0, Math.round(bedtimeAbsolute - desiredBedtimeAbsolute));
  const alreadyPastLatestWake = elapsed >= goal || rawGoal <= 0;

  return {
    goal,
    bedtime,
    desiredBedtime,
    routineStart,
    latestWake,
    finalWindow,
    delayFromDesired,
    alreadyPastLatestWake
  };
}

function finalWakeWindowBeforeNight() {
  const profile = wakeWindowForAge(currentBabyAgeMonths());
  return clamp(profile.target + 35, profile.min + 20, profile.max + 35);
}

function nightPlanCenterHint(plan, elapsed, remaining) {
  if (plan.alreadyPastLatestWake || remaining <= 0) {
    const delayText = plan.delayFromDesired ? ` · sono ajustado +${formatDuration(plan.delayFromDesired)}` : "";
    return `ultima soneca: pode encerrar. Rotina ${minutesToTime(plan.routineStart)} · dormir perto de ${minutesToTime(plan.bedtime)}${delayText}`;
  }
  return `ultima soneca: faltam ${formatDuration(remaining)}. Encerrar ate ${minutesToTime(plan.latestWake)} para rotina ${minutesToTime(plan.routineStart)}`;
}

function activeLastNapAssistantText(plan, elapsed, remaining) {
  if (plan.alreadyPastLatestWake || remaining <= 0) {
    if (plan.delayFromDesired) {
      return `A soneca esticou e pode reduzir a pressão de sono. Mantenha uma rotina calma, mas o sono pode funcionar melhor perto de ${minutesToTime(plan.bedtime)} em vez de ${minutesToTime(plan.desiredBedtime)}. Até lá, prefira brincadeira baixa, pouca luz, banho, mama e colo tranquilo sem forçar dormir.`;
    }
    return `Esta parece ser a ultima soneca do dia. Para tentar dormir perto de ${minutesToTime(plan.bedtime)}, pode encerrar quando ela der sinais de despertar e iniciar uma rotina calma por volta de ${minutesToTime(plan.routineStart)}.`;
  }
  return `Esta parece ser a ultima soneca. Deixe dormir ate cerca de ${formatDuration(plan.goal)} no total; faltam ${formatDuration(remaining)}. A ideia e acordar ate ${minutesToTime(plan.latestWake)} para caber brincadeira calma, banho, mamada e alvo de dormir perto de ${minutesToTime(plan.bedtime)}.`;
}

function napGoalMinutesForIndex(napIndex) {
  const historicalGoal = historicalNapGoalMinutesForIndex(napIndex);
  const completedNaps = napsToday();
  if (!completedNaps.length) return historicalGoal;

  const goals = sleepGoalsForAge(currentBabyAgeMonths());
  const adjustedDayTarget = SleepCalculations.recoveryAdjustedDayTarget(
    goals.day,
    goals.night,
    latestNightSleepMinutes(),
    latestNightAwakeMinutes()
  );
  const remainingSlots = Math.max(1, plannedNapCount() - completedNaps.length);

  return SleepCalculations.distributedNapGoal({
    historicalGoal,
    adjustedDayTarget,
    completedDaySleep: dayNapSleepMinutes(),
    completedNapCount: completedNaps.length,
    remainingSlots
  });
}

function historicalNapGoalMinutesForIndex(napIndex) {
  const samples = napDurationSamplesByIndex(napIndex);
  if (samples.length) {
    const average = Math.round(samples.reduce((sum, value) => sum + value, 0) / samples.length);
    return clamp(average, 35, 140);
  }

  const age = currentBabyAgeMonths();
  if (age <= 4) return 60;
  if (age <= 8) return 75;
  if (age <= 15) return napIndex === 1 ? 90 : 75;
  return 90;
}

function napDurationSamplesByIndex(napIndex) {
  const byDay = new Map();
  state.naps.forEach((nap) => {
    const start = new Date(nap.start);
    if (Number.isNaN(start.getTime())) return;
    const key = recordDateInputValue(nap);
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(nap);
  });

  const samples = [];
  byDay.forEach((naps) => {
    const ordered = naps.slice().sort((a, b) => new Date(a.start) - new Date(b.start));
    const nap = ordered[napIndex - 1];
    if (nap) {
      const duration = safeDuration(nap);
      if (duration >= 15 && duration <= 180) samples.push(duration);
    }
  });
  return samples.slice(-10);
}

function napIndexForStart(startedAt) {
  const key = dateInputValue(startedAt);
  return state.naps.filter((nap) => {
    const start = new Date(nap.start);
    return !Number.isNaN(start.getTime()) && dateInputValue(start) === key && start < startedAt;
  }).length + 1;
}

function napGoalPercent(duration, goal) {
  const safeGoal = Math.max(1, Math.round(Number(goal) || 1));
  return clamp(Math.round((Math.max(0, Number(duration) || 0) / safeGoal) * 100), 0, 150);
}

function safeDuration(nap) {
  const direct = Number(nap.duration);
  if (Number.isFinite(direct) && direct > 0) return Math.round(direct);

  const start = new Date(nap.start).getTime();
  const end = new Date(nap.end).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.max(1, Math.round((end - start) / 60000));
}

function timeLabel(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function toDateTimeLocalValue(date) {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

function toLocalDateTimeValue(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}T${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:00`;
}

function dateInputValue(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDateInputValue(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

function recordDateInputValue(record) {
  const date = new Date(record.start);
  return dateInputValue(date);
}

function startOfWeek(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + diff);
  return start;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function shortDateLabel(date) {
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function shortWeekdayLabel(date) {
  const labels = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
  return labels[date.getDay()];
}

function dateLabel(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "--/--";
  return date.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
