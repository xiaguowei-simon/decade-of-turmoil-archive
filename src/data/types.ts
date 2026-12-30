export type EvidenceTier =
  | 'official-document'
  | 'academic-research'
  | 'memoir-oral'
  | 'local-gazetteer'
  | 'newspaper-contemporary'
  | 'to-be-verified';

export type VerificationStatus = 'verified' | 'contested' | 'to-be-verified';

export interface DatedRelation {
  targetId: string;
  targetName: string;
  relationType:
    | 'cooperation'
    | 'conflict'
    | 'hierarchy'
    | 'alliance'
    | 'kinship'
    | 'organization';
  period: string;
  startYear: number;
  endYear: number;
  description: string;
  evidenceType: 'fact' | 'inference';
  sourceIds: string[];
}

export interface Person {
  id: string;
  name: string;
  birthYear: number;
  deathYear: number | null;
  identity: string;
  category:
    | 'top-leadership'
    | 'central-crg'
    | 'military'
    | 'senior-cadre'
    | 'red-guard-rebel'
    | 'intellectual-cultural'
    | 'dissident-victim'
    | 'regional-leader';
  roles: string[];
  summary: string;
  preCrBio: string;
  duringCrBio: string;
  keyEventIds: string[];
  politicalStanceChanges: string;
  relations: DatedRelation[];
  persecutionExperience: string;
  subsequentFate: string;
  evaluations: {
    perspective: string;
    content: string;
    sourceId?: string;
  }[];
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  year: number;
  month: number;
  day?: number;
  dateDisplay: string;
  location: string;
  regionId: string;
  eventType:
    | 'political-decision'
    | 'mass-movement'
    | 'power-seizure'
    | 'military-conflict'
    | 'persecution'
    | 'diplomacy'
    | 'economy-society'
    | 'culture-education';
  summary: string;
  background: string;
  process: string;
  keyPersonIds: string[];
  organizations: string[];
  directCause: string;
  longTermCause: string;
  outcome: string;
  impact: string;
  controversies: string;
  relatedEventIds: string[];
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface SourceItem {
  id: string;
  title: string;
  authorOrIssuer: string;
  date: string;
  year?: number;
  sourceType:
    | 'central-document'
    | 'meeting-record'
    | 'leader-speech'
    | 'newspaper'
    | 'magazine'
    | 'mass-publication'
    | 'big-character-poster'
    | 'letter-diary'
    | 'memoir'
    | 'local-gazetteer'
    | 'photo-film'
    | 'investigation-report'
    | 'academic-paper'
    | 'monograph'
    | 'oral-history';
  historicalBackground: string;
  originalProvenance: string;
  externalUrl?: string;
  publicationInfo: string;
  copyrightStatus: string;
  relatedPersonIds: string[];
  relatedEventIds: string[];
  summary: string;
  credibilityNote: string;
  tier: EvidenceTier;
  isUserUploaded?: boolean;
  userNotes?: string;
  tags?: string[];
}

export interface TopicChapter {
  id: string;
  title: string;
  body: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface ResearchTopic {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'major-event' | 'institutional' | 'regional-violence' | 'political-shift' | 'post-cr';
  summary: string;
  chapters: TopicChapter[];
  controversies: string;
  relatedPersonIds: string[];
  relatedEventIds: string[];
  sourceIds: string[];
  readingMinutes: number;
}

export interface BackgroundTopic {
  id: string;
  order: number;
  title: string;
  period: string;
  summary: string;
  historicalBackground: string;
  deepCauses: string;
  directTrigger: string;
  keyPeople: string[];
  process: string;
  positions: string;
  politicalSocialImpact: string;
  subsequentDevelopment: string;
  controversies: string;
  sourceIds: string[];
  furtherReading: string[];
}

export interface RegionArchive {
  id: string;
  name: string;
  code: string;
  macroRegion: '华北' | '东北' | '华东' | '华中' | '华南' | '西南' | '西北';
  gridX: number;
  gridY: number;
  majorEvents: string[];
  massOrganizations: string[];
  politicalLandscape: string;
  powerSeizureProcess: string;
  militaryIntervention: string;
  localMovements: string;
  persecutedGroups: string;
  notableCases: string[];
  localGazetteers: string[];
  relatedEventIds: string[];
  sourceIds: string[];
}

export interface StatisticalNote {
  figure: string;
  source: string;
  scope: string;
  timeRecorded: string;
  caliber: string;
  reliability: '高（官方/档案复核）' | '中（学术估算/地方志汇总）' | '存争议（多口径并列）';
  alternativeEstimates: string;
}

export interface PersecutionCase {
  id: string;
  title: string;
  category:
    | '冤假错案'
    | '知识分子迫害'
    | '干部迫害'
    | '教师与学生受害事件'
    | '非法拘禁'
    | '抄家'
    | '批斗'
    | '劳动改造'
    | '集体暴力'
    | '地方屠杀'
    | '少数民族受迫害事件'
    | '女性受迫害经历'
    | '家庭出身歧视'
    | '自杀与非正常死亡'
    | '后续平反与司法处理';
  period: string;
  location: string;
  background: string;
  victims: string;
  responsibleEntities: string;
  process: string;
  evidenceBasis: string;
  investigationStatus: string;
  subsequentHandling: string;
  controversies: string;
  statistics?: StatisticalNote;
  sourceIds: string[];
}

export interface DailyLifeGroup {
  id: string;
  groupName: string;
  summary: string;
  incomeAndRations: string;
  dailyRoutine: string;
  politicalImpact: string;
  socialMobility: string;
  regionalUrbanRuralGap: string;
  reconstructionScenario: {
    year: number;
    setting: string;
    narrative: string;
    disclaimer: string;
  };
  sourceIds: string[];
}

export interface DailyLifeDimension {
  id: string;
  title: string;
  summary: string;
  details: string;
  regionalDifference: string;
  sourceIds: string[];
}

export interface EconomyYearRecord {
  year: number;
  periodTag: '1950s参考' | '1960s初调整' | '文革时期' | '改革开放初';
  gdpGrowthPct: number | null;
  grainMillionTons: number | null;
  steelMillionTons: number | null;
  fiscalRevenueBillionYuan: number | null;
  note: string;
}

export interface EconomyTheme {
  id: string;
  title: string;
  summary: string;
  analysis: string;
  statisticalCaveat: string;
  sourceIds: string[];
}

export interface CultureEducationTopic {
  id: string;
  domain: '文化艺术' | '文物与传统' | '教育与科研';
  title: string;
  period: string;
  summary: string;
  analysis: string;
  archivalVisualNote: string;
  sourceIds: string[];
}

export interface MilitaryDiplomacyTopic {
  id: string;
  domain: '军队专题' | '外交专题';
  title: string;
  period: string;
  summary: string;
  analysis: string;
  sourceIds: string[];
}

export interface DiplomaticMilestone {
  year: number;
  date: string;
  title: string;
  partner: string;
  shift: string;
  significance: string;
  sourceIds: string[];
}

export interface HistoriographyPosition {
  category:
    | '中国官方历史评价'
    | '中国大陆学术研究'
    | '香港及台湾学术研究'
    | '欧美历史学者研究'
    | '当事人回忆'
    | '地方历史研究';
  proponent: string;
  researchTime: string;
  coreThesis: string;
  keyEvidence: string;
  representativeWorks: string;
  supportAndCritique: string;
  evidenceLimitations: string;
  currentProgress: string;
  sourceIds: string[];
}

export interface Claim {
  id: string;
  topicTitle: string;
  disputeType: '事实争议' | '解释争议' | '事实与解释交织';
  statement: string;
  context: string;
  internalDiversityNote: string;
  supportingEvidence: string;
  counterEvidence: string;
  disputeStatus: VerificationStatus;
  positions: HistoriographyPosition[];
  sourceIds: string[];
}

export interface ConceptEntry {
  id: string;
  term: string;
  pinyinInitial: string;
  category:
    | '政治理论与口号'
    | '政治标签与身份'
    | '组织与机构'
    | '运动与事件'
    | '日常生活与制度'
    | '文化教育与传媒'
    | '文革后反思与平反';
  isPoliticalLabel: boolean;
  definition: string;
  historicalBackground: string;
  contemporaryUsage: string;
  regionalVariation: string;
  socialImpact: string;
  relatedEventIds: string[];
  relatedPersonIds: string[];
  sourceIds: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  nodeType: 'person' | 'organization' | 'event' | 'policy' | 'region';
  yearStart: number;
  yearEnd: number;
  summary: string;
  linkTo: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relationType:
    | 'cooperation'
    | 'conflict'
    | 'hierarchy'
    | 'alliance'
    | 'kinship'
    | 'organization'
    | 'causality';
  label: string;
  period: string;
  yearStart: number;
  yearEnd: number;
  evidenceType: 'fact' | 'inference';
  sourceIds: string[];
}

export interface ArchivalMediaItem {
  id: string;
  title: string;
  category:
    | '历史人物'
    | '重大会议'
    | '群众运动'
    | '历史报刊'
    | '历史文件'
    | '城市生活'
    | '农村生活'
    | '工厂生产'
    | '学校教育'
    | '知识青年'
    | '文化艺术'
    | '外交活动'
    | '历史遗址';
  dateTaken: string;
  location: string;
  photographerOrCreator: string;
  originalProvenance: string;
  description: string;
  copyrightStatus: string;
  archivalReferenceUrl?: string;
  relatedEventIds: string[];
  hasLocalImage: boolean;
  placeholderNotice: string;
}

export interface LearningStage {
  stage: number;
  title: string;
  subtitle: string;
  objectives: string[];
  requiredRoutes: { label: string; path: string }[];
  relatedEventIds: string[];
  relatedPersonIds: string[];
  sourceIds: string[];
  recommendedBooks: string[];
  researchPrompt: string;
}

export interface AftermathMilestone {
  id: string;
  year: string;
  title: string;
  summary: string;
  analysis: string;
  sourceIds: string[];
}

export interface LongTermImpact {
  id: string;
  domain: string;
  directImpact: string;
  indirectImpact: string;
  debatedCausalInterpretation: string;
  sourceIds: string[];
}

export interface BookmarkItem {
  id: string;
  entityType: 'topic' | 'event' | 'person' | 'source' | 'concept' | 'background' | 'case';
  entityId: string;
  title: string;
  path: string;
  savedAt: string;
  collectionId?: string;
}

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  relatedPath?: string;
  relatedTitle?: string;
  excerpt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchCollection {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface ReadingRecord {
  path: string;
  title: string;
  module: string;
  progress: number;
  lastReadAt: string;
}

export interface UserPreferences {
  theme: 'paper' | 'dark' | 'night';
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
}

export interface WorkbenchBackup {
  version: string;
  exportedAt: string;
  bookmarks: BookmarkItem[];
  notes: StudyNote[];
  collections: ResearchCollection[];
  readingHistory: ReadingRecord[];
  completedStages: number[];
  stageNotes: Record<number, string>;
  customSources: SourceItem[];
  searchHistory: string[];
  preferences: UserPreferences;
}
