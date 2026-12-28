/* eslint-disable */
/** Generated from WSO OpenAPI — do not edit. yarn codegen */

export interface AdminModeratorTaskResponse {
  context?: any;
  createdAt?: string;
  id?: number;
  requestingUser?: ModelsUser;
  requestingUserID?: number;
  resolution?: ModelsModeratorTaskResolution;
  resolvedAt?: string;
  resolvedByUser?: ModelsUser;
  resolvedByUserID?: number;
  taskFields?: Record<string, any>;
  taskReference?: string;
  taskType?: ModelsModeratorTaskType;
  updatedAt?: string;
}

export interface AdminResolveTasksBody {
  resolution: any;
}

export interface AdminUpdateUserAccessParams {
  bans?: AdminUserBans;
  factrakAdmin?: boolean;
}

export interface AdminUserAccess {
  admin?: boolean;
  bans?: AdminUserBans;
  factrakAdmin?: boolean;
  name?: string;
  type?: string;
  unixID?: string;
  userID?: number;
}

export interface AdminUserBans {
  bulletinRead?: boolean;
  bulletinWrite?: boolean;
  dormtrak?: boolean;
  factrak?: boolean;
  reason?: string;
}

export interface AdminCreateJobRunRequest {
  params?: Record<string, any>;
  runAt?: string;
}

export interface AdminJobInfo {
  description?: string;
  disabled?: boolean;
  hasActiveRun?: boolean;
  name?: string;
  nextRunAt?: string;
  params?: Array<RegistryParam>;
  schedule?: RegistrySchedule;
}

export interface AdminListUsersResponse {
  users?: Array<AdminUserAccess>;
}

export interface AdminUpdateJobRequest {
  disabled: boolean;
}

export interface AuthAuthResponse {
  expire?: string;
  token?: string;
}

export interface AutocompleteACEntry {
  id?: number;
  type?: string;
  value?: string;
}

export interface BannerBanner {
  link?: string;
  sub?: string;
  text?: string;
  type?: string;
  visible?: boolean;
}

export interface BoardCreateReplyParams {
  content: string;
}

export interface BoardCreateThreadParams {
  body: string;
  book?: BoardThreadBookParams;
  endsAt?: string;
  intent?: string;
  poll?: BoardCreateThreadPollParams;
  repliesEnabled?: boolean;
  resolved?: boolean;
  ride?: BoardCreateThreadRideParams;
  startsAt?: string;
  title: string;
  type: string;
}

export interface BoardThreadBookParams {
  condition?: string;
  isbn: string;
}

export interface BoardUpdateReplyParams {
  content?: string;
}

export interface BoardUpdateThreadParams {
  body?: string;
  book?: BoardThreadBookParams;
  endsAt?: string;
  intent?: string;
  removeBook?: boolean;
  repliesEnabled?: boolean;
  resolved?: boolean;
  ride?: BoardCreateThreadRideParams;
  startsAt?: string;
  title?: string;
  type?: string;
}

export interface BoardVoteParams {
  optionID: number;
}

export interface BoardCreateThreadPollParams {
  closesAt?: string;
  options?: Array<string>;
}

export interface BoardCreateThreadRideParams {
  destination?: string;
  offeringRide?: boolean;
  source?: string;
}

export interface BooktrakCreateBookListingParams {
  bookID: number;
  condition?: any;
  description?: string;
  listingType: any;
}

export interface BooktrakCreateBookParams {
  isbn: string;
}

export interface BooktrakUpdateBookCoursesParams {
  courseIDs: Array<number>;
}

export interface BulletinCreateBulletinParams {
  body: string;
  endDate?: string;
  offer?: boolean;
  startDate?: string;
  title: string;
  type: string;
}

export interface BulletinCreateDiscussionParams {
  content: string;
  title: string;
}

export interface BulletinCreatePostParams {
  content: string;
  discussionID: number;
}

export interface BulletinCreateRideParams {
  body: string;
  date: string;
  destination: string;
  offer?: boolean;
  source: string;
}

export interface BulletinUpdateBulletinParams {
  body?: string;
  endDate?: string;
  offer?: boolean;
  startDate?: string;
  title?: string;
}

export interface BulletinUpdatePostParams {
  content?: string;
}

export interface BulletinUpdateRideParams {
  body?: string;
  date?: string;
  offer?: boolean;
}

export interface CoursesAddMyCourseRequest {
  classNbrs?: Array<number>;
  crseID: string;
  hidden?: boolean;
  strm?: number;
}

export interface CoursesAreaResponse {
  abbreviation?: string;
  attributes?: Array<CoursesAttributeResponse>;
  catalogKind?: string;
  catalogSubjects?: Array<string>;
  catalogURL?: string;
  curriculumPDFURL?: string;
  description?: string;
  id?: number;
  name?: string;
  websiteURL?: string;
}

export interface CoursesAttributeResponse {
  area?: string;
  code?: string;
  kind?: string;
  name?: string;
}

export interface CoursesCanonicalListingResponse {
  code?: string;
  firstValidYear?: number;
  lastValidYear?: number;
  letter?: string;
  number?: number;
  subject?: string;
}

export interface CoursesCodeDistributions {
  code?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  qfr?: boolean;
  wac?: boolean;
}

export interface CoursesCourseFactrakResponse {
  crseID?: string;
  currentRecommends?: number;
  currentReviews?: number;
  recommends?: number;
  reviews?: number;
}

export interface CoursesCourseHistoryEntry {
  instructors?: Array<CoursesInstructorResponse>;
  label?: string;
  source?: string;
  status?: string;
  strm?: number;
  title?: string;
}

export interface CoursesCourseInSemesterResponse {
  attributes?: Array<string>;
  byCode?: Array<CoursesCodeDistributions>;
  campus?: string;
  classFormat?: string;
  components?: string;
  crseID?: string;
  departmentNotes?: string;
  description?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  dpeNotes?: string;
  enrollmentPreferences?: string;
  extraInfo?: string;
  fifthCourse?: boolean;
  gradingBasis?: string;
  gradingBasisDesc?: string;
  listings?: Array<CoursesListingResponse>;
  materialFee?: string;
  passFail?: boolean;
  prereqs?: string;
  qfr?: boolean;
  qfrNotes?: string;
  requirementsEvaluation?: string;
  sections?: Array<CoursesSectionResponse>;
  shortDescription?: string;
  source?: string;
  status?: string;
  strm?: number;
  term?: CoursesTermResponse;
  title?: string;
  units?: string;
  wac?: boolean;
  wacNotes?: string;
}

export interface CoursesCourseQuestionStats {
  count?: number;
  department?: Array<number>;
  percent?: boolean;
  question?: string;
  value?: number;
}

export interface CoursesCourseRelatedResponse {
  attributes?: Array<CoursesRelatedAttributeResponse>;
  professors?: Array<CoursesRelatedProfessorResponse>;
  strm?: number;
}

export interface CoursesCourseResponse {
  crseID?: string;
  description?: string;
  history?: Array<CoursesCourseHistoryEntry>;
  listings?: Array<CoursesCanonicalListingResponse>;
  professors?: Array<CoursesInstructorResponse>;
  title?: string;
}

export interface CoursesCourseSearchResult {
  crseID?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  lastOffered?: CoursesCourseTermRef;
  listings?: Array<CoursesListingResponse>;
  qfr?: boolean;
  terms?: Array<CoursesCourseTermRef>;
  title?: string;
  wac?: boolean;
}

export interface CoursesCourseStatsResponse {
  department?: string;
  questions?: Array<CoursesCourseQuestionStats>;
}

export interface CoursesCourseTermRef {
  label?: string;
  source?: string;
  status?: string;
  strm?: number;
}

export interface CoursesDistributionsResponse {
  earned?: CoursesPlanDistributions;
  needed?: CoursesPlanDistributions;
  withPlanned?: CoursesPlanDistributions;
}

export interface CoursesImportTranscriptRequest {
  courses: Array<CoursesTranscriptCourseRef>;
}

export interface CoursesImportTranscriptResponse {
  added?: number;
  kept?: number;
  removed?: number;
  reviewed?: number;
  through?: number;
}

export interface CoursesInstructorResponse {
  name?: string;
  userID?: number;
}

export interface CoursesLinkMyReviewRequest {
  classNbr: number;
  strm: number;
}

export interface CoursesListingResponse {
  code?: string;
  letter?: string;
  number?: number;
  subject?: string;
}

export interface CoursesMeetingResponse {
  days?: string;
  end?: string;
  facility?: string;
  start?: string;
}

export interface CoursesMyCourseResponse {
  components?: Array<string>;
  crseID?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  hasReview?: boolean;
  hidden?: boolean;
  id?: number;
  listings?: Array<CoursesListingResponse>;
  missingComponents?: Array<string>;
  qfr?: boolean;
  sections?: Array<CoursesSectionResponse>;
  term?: any;
  title?: string;
  wac?: boolean;
}

export interface CoursesMyReviewResponse {
  comment?: string;
  course?: string;
  courseLinkVerificationSource?: string;
  createdTime?: string;
  crseID?: string;
  id?: number;
  linked?: any;
  professor?: string;
  professorID?: number;
  semester?: string;
  suggestions?: Array<CoursesReviewSectionRef>;
  wouldRecommendCourse?: boolean;
  wouldTakeAnother?: boolean;
}

export interface CoursesPlanDistributions {
  div1?: number;
  div2?: number;
  div3?: number;
  dpe?: number;
  qfr?: number;
  ws?: number;
}

export interface CoursesProfessorCourseResponse {
  crseID?: string;
  lastTaught?: any;
  listings?: Array<CoursesListingResponse>;
  reviews?: number;
  terms?: Array<CoursesCourseTermRef>;
  termsTaught?: number;
  title?: string;
}

export interface CoursesProfessorQuestionStats {
  count?: number;
  department?: Array<number>;
  percent?: boolean;
  question?: string;
  terms?: Array<CoursesProfessorTermStat>;
  value?: number;
}

export interface CoursesProfessorResponse {
  atWilliams?: boolean;
  courses?: Array<CoursesProfessorCourseResponse>;
  department?: string;
  id?: number;
  name?: string;
  office?: string;
  teachingThisYear?: boolean;
  title?: string;
  unixID?: string;
}

export interface CoursesProfessorStatsResponse {
  department?: string;
  questions?: Array<CoursesProfessorQuestionStats>;
}

export interface CoursesProfessorSummaryResponse {
  atWilliams?: boolean;
  department?: string;
  id?: number;
  name?: string;
  teachingThisYear?: boolean;
  title?: string;
  unixID?: string;
}

export interface CoursesProfessorTermStat {
  count?: number;
  label?: string;
  strm?: number;
  value?: number;
}

export interface CoursesRelatedAttributeResponse {
  code?: string;
  courses?: Array<CoursesTermCourseResponse>;
}

export interface CoursesRelatedProfessorResponse {
  courses?: Array<CoursesProfessorCourseResponse>;
  instructor?: CoursesInstructorResponse;
}

export interface CoursesReviewSectionRef {
  classNbr?: number;
  code?: string;
  component?: string;
  crseID?: string;
  meetings?: Array<CoursesMeetingResponse>;
  section?: string;
  strm?: number;
  termLabel?: string;
  title?: string;
}

export interface CoursesSchedulerStateRequest {
  state: Record<string, any>;
}

export interface CoursesSchedulerStateResponse {
  state?: Record<string, any>;
  updatedAt?: string;
}

export interface CoursesSectionResponse {
  classNbr?: number;
  code?: string;
  component?: string;
  consent?: string;
  enrollmentLimit?: number;
  expectedEnrollment?: number;
  instructors?: Array<CoursesInstructorResponse>;
  meetings?: Array<CoursesMeetingResponse>;
  section?: string;
  status?: string;
}

export interface CoursesTermCatalogResponse {
  courses?: Array<CoursesTermCourseResponse>;
  term?: CoursesTermResponse;
}

export interface CoursesTermCourseResponse {
  attributes?: Array<string>;
  byCode?: Array<CoursesCodeDistributions>;
  campus?: string;
  classFormat?: string;
  components?: string;
  crseID?: string;
  description?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  fifthCourse?: boolean;
  gradingBasis?: string;
  gradingBasisDesc?: string;
  listings?: Array<CoursesListingResponse>;
  passFail?: boolean;
  qfr?: boolean;
  sections?: Array<CoursesSectionResponse>;
  shortDescription?: string;
  source?: string;
  status?: string;
  strm?: number;
  title?: string;
  units?: string;
  wac?: boolean;
}

export interface CoursesTermResponse {
  courseCount?: number;
  current?: boolean;
  endDate?: string;
  label?: string;
  skipDates?: Array<string>;
  startDate?: string;
  strm?: number;
  term?: string;
  year?: number;
}

export interface CoursesTranscriptCourseRef {
  crseID: string;
  strm: number;
}

export interface CoursesTranscriptPreviewResponse {
  format?: string;
  remove?: Array<CoursesMyCourseResponse>;
  reviewed?: Array<CoursesMyCourseResponse>;
  rows?: Array<CoursesTranscriptRow>;
  through?: number;
}

export interface CoursesTranscriptRow {
  catalogTitle?: string;
  code?: string;
  crseID?: string;
  status?: string;
  strm?: number;
  termLabel?: string;
  title?: string;
}

export interface CoursesUpdateMyCourseRequest {
  classNbrs?: Array<number>;
  hidden?: boolean;
}

export interface DormtrakDormRoomPhotoInfo {
  dormRoomId?: number;
  name?: string;
  number?: number;
  reviewId?: number;
}

export interface DormtrakReviewCreateParams {
  bathroomDesc?: string;
  bedAdjustable?: boolean;
  closet?: string;
  comment?: string;
  commonRoomAccess?: boolean;
  commonRoomDesc?: string;
  dormRoomID: number;
  flooring?: string;
  keyOrCard?: string;
  location?: number;
  loudness?: number;
  noise?: string;
  privateBathroom?: boolean;
  satisfaction?: number;
  thermostatAccess?: boolean;
  wifi?: number;
}

export interface DormtrakReviewUpdateParams {
  bathroomDesc?: string;
  bedAdjustable?: boolean;
  closet?: string;
  comment?: string;
  commonRoomAccess?: boolean;
  commonRoomDesc?: string;
  flooring?: string;
  keyOrCard?: string;
  location?: number;
  loudness?: number;
  noise?: string;
  privateBathroom?: boolean;
  satisfaction?: number;
  thermostatAccess?: boolean;
  wifi?: number;
}

export interface FactrakAgreementCreateParams {
  agree?: boolean;
}

export interface FactrakAgreementUpdateParams {
  agree?: boolean;
}

export interface FactrakDeficitExemptionCreateParams {
  reason: string;
}

export interface FactrakDeficitExemptionCreatedResponse {
  id?: number;
  semesterSeason?: string;
  semesterYear?: number;
}

export interface FactrakDeficitExemptionStatusResponse {
  requested?: boolean;
}

export interface FactrakSurveyCreateParams {
  approachability?: number;
  areaOfStudyAbbreviation?: string;
  classNbr?: number;
  comment: string;
  courseFormat?: string;
  courseID?: number;
  courseNumber?: string;
  courseStimulating?: number;
  courseWorkload?: number;
  gradeReceived?: string;
  leadLecture?: number;
  mentalHealthSupport?: number;
  outsideHelpfulness?: number;
  professorID?: number;
  promoteDiscussion?: number;
  semesterSeason?: string;
  semesterYear?: number;
  strm?: number;
  wouldRecommendCourse?: boolean;
  wouldTakeAnother?: boolean;
}

export interface FactrakSurveyUpdateParams {
  approachability?: number;
  comment?: string;
  courseFormat?: string;
  courseStimulating?: number;
  courseWorkload?: number;
  gradeReceived?: string;
  leadLecture?: number;
  mentalHealthSupport?: number;
  outsideHelpfulness?: number;
  promoteDiscussion?: number;
  semesterSeason?: string;
  semesterYear?: number;
  wouldRecommendCourse?: boolean;
  wouldTakeAnother?: boolean;
}

export interface FeedbackCreateFeedbackParams {
  notes: string;
  preferredName?: string;
  url?: string;
  userID?: number;
}

export interface FeedbackUpdateFeedbackParams {
  adminNotes?: string;
  issue?: string;
  priority?: ModelsFeedbackPriority;
}

export interface GoodrichCreateOrderParams {
  comboDeal?: boolean;
  date?: string;
  idNumber?: string;
  items?: Array<ModelsGoodrichOrderItem>;
  leaseID?: string;
  notes?: string;
  paymentMethod?: ModelsGoodrichPaymentMethod;
  phoneNumber?: string;
  timeSlot?: string;
}

export interface GoodrichOrderLease {
  expiry?: string;
  id?: string;
}

export interface GoodrichTimeSlot {
  closedSpots?: number;
  formatted?: string;
  hour?: number;
  minute?: number;
  openSpots?: number;
}

export interface GoodrichUpdateMenuItemParams {
  available?: boolean;
  quantity?: number;
  quantityLimit?: boolean;
}

export interface GoodrichUpdateOrderParams {
  adminNotes?: string;
  status?: ModelsGoodrichOrderStatus;
}

export interface IdentityCredentials {
  localIP?: boolean;
  password?: string;
  unixID?: string;
  useIP?: boolean;
}

export interface ModelsAreaOfStudy {
  abbreviation?: string;
  catalogKind?: string;
  catalogURL?: string;
  courses?: Array<ModelsCourse>;
  curriculumPDFURL?: string;
  department?: ModelsDepartment;
  departmentID?: number;
  description?: string;
  id?: number;
  name?: string;
  professors?: Array<ModelsUser>;
  websiteURL?: string;
}

export interface ModelsBannedUser {
  bulletinRead?: boolean;
  bulletinWrite?: boolean;
  dormtrak?: boolean;
  ephcatch?: boolean;
  ephmatch?: boolean;
  factrak?: boolean;
  id?: number;
  reason?: string;
  user?: any;
  userID?: number;
}

export interface ModelsBoardPoll {
  closed?: boolean;
  closesAt?: string;
  id?: number;
  myVote?: number;
  options?: Array<ModelsBoardPollOption>;
  threadID?: number;
  totalVotes?: number;
}

export interface ModelsBoardPollOption {
  id?: number;
  label?: string;
  votes?: number;
}

export interface ModelsBoardPost {
  content?: string;
  createdAt?: string;
  exUserName?: string;
  id?: number;
  images?: Array<ModelsBoardPostImage>;
  isOP?: boolean;
  thread?: ModelsBoardThread;
  threadID?: number;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsBoardPostImage {
  height?: number;
  id?: number;
  postID?: number;
  width?: number;
}

export interface ModelsBoardRideInformation {
  destination?: string;
  id?: number;
  offeringRide?: boolean;
  source?: string;
  thread?: ModelsBoardThread;
  threadID?: number;
}

export interface ModelsBoardThread {
  body?: string;
  book?: ModelsBoardThreadBook;
  createdAt?: string;
  endsAt?: string;
  exUserName?: string;
  id?: number;
  imageCount?: number;
  intent?: string;
  lastActive?: string;
  poll?: ModelsBoardPoll;
  posts?: Array<ModelsBoardPost>;
  repliesEnabled?: boolean;
  replyCount?: number;
  resolved?: boolean;
  ride?: ModelsBoardRideInformation;
  startsAt?: string;
  title?: string;
  type?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsBoardThreadBook {
  book?: ModelsBook;
  bookID?: number;
  condition?: string;
  id?: number;
  threadID?: number;
}

export interface ModelsBook {
  authors?: Array<string>;
  bookListings?: Array<ModelsBookListing>;
  courses?: Array<ModelsCourse>;
  id?: number;
  imageLink?: string;
  infoLink?: string;
  isbn13?: string;
  publisher?: string;
  subtitle?: string;
  title?: string;
}

export interface ModelsBookListing {
  book?: ModelsBook;
  bookID?: number;
  condition?: any;
  description?: string;
  id?: number;
  listingType?: any;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsBulletin {
  body?: string;
  endDate?: string;
  id?: number;
  offer?: boolean;
  startDate?: string;
  title?: string;
  type?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsBulletinRide {
  body?: string;
  date?: string;
  destination?: string;
  id?: number;
  offer?: boolean;
  source?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsCondition {
  [key: string]: any;
}

export interface ModelsCourse {
  areaOfStudy?: ModelsAreaOfStudy;
  areaOfStudyID?: number;
  books?: Array<ModelsBook>;
  factrakScore?: number;
  factrakSurveys?: Array<ModelsFactrakSurvey>;
  id?: number;
  number?: string;
  professors?: Array<ModelsUser>;
}

export interface ModelsCourseCanonical {
  coursesInSemester?: Array<ModelsCourseInSemester>;
  crseID?: string;
  description?: string;
  id?: number;
  listings?: Array<ModelsCourseListing>;
  offerings?: Array<ModelsCourseOffering>;
  title?: string;
}

export interface ModelsCourseInSemester {
  attributes?: string;
  campus?: string;
  classFormat?: string;
  components?: string;
  courseCanonical?: ModelsCourseCanonical;
  courseCanonicalID?: number;
  departmentNotes?: string;
  description?: string;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  dpeNotes?: string;
  enrollmentPreferences?: string;
  extraInfo?: string;
  gradingBasis?: string;
  id?: number;
  materialFee?: string;
  offerings?: Array<ModelsCourseOffering>;
  prereqs?: string;
  qfr?: boolean;
  qfrNotes?: string;
  requirementsEvaluation?: string;
  shortDescription?: string;
  source?: string;
  status?: string;
  strm?: number;
  term?: string;
  title?: string;
  units?: string;
  wac?: boolean;
  wacNotes?: string;
  year?: number;
}

export interface ModelsCourseListing {
  courseCanonical?: ModelsCourseCanonical;
  courseCanonicalID?: number;
  firstValidYear?: number;
  id?: number;
  lastValidYear?: number;
  letter?: string;
  number?: number;
  subject?: string;
}

export interface ModelsCourseOffering {
  attributes?: string;
  catalogLetter?: string;
  catalogNumber?: number;
  classNbr?: number;
  component?: string;
  consent?: string;
  courseCanonical?: ModelsCourseCanonical;
  courseCanonicalID?: number;
  courseInSemester?: ModelsCourseInSemester;
  courseInSemesterID?: number;
  div1?: boolean;
  div2?: boolean;
  div3?: boolean;
  dpe?: boolean;
  enrollmentLimit?: number;
  expectedEnrollment?: number;
  id?: number;
  instructors?: Array<ModelsCourseOfferingInstructor>;
  meetings?: Array<ModelsCourseOfferingMeeting>;
  qfr?: boolean;
  section?: string;
  source?: string;
  status?: string;
  strm?: number;
  subject?: string;
  term?: string;
  title?: string;
  wac?: boolean;
  year?: number;
}

export interface ModelsCourseOfferingInstructor {
  id?: number;
  nameAsListed?: string;
  offering?: ModelsCourseOffering;
  offeringID?: number;
  unixID?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsCourseOfferingMeeting {
  days?: string;
  end?: string;
  facility?: string;
  id?: number;
  offering?: ModelsCourseOffering;
  offeringID?: number;
  start?: string;
}

export interface ModelsDepartment {
  areasOfStudy?: Array<ModelsAreaOfStudy>;
  id?: number;
  name?: string;
  users?: Array<ModelsUser>;
}

export interface ModelsDiscussion {
  createdTime?: string;
  exUserName?: string;
  id?: number;
  lastActive?: string;
  posts?: Array<ModelsPost>;
  title?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsDorm {
  averageDoubleArea?: number;
  averageSingleArea?: number;
  bathroomRatio?: number;
  built?: number;
  capacity?: number;
  description?: string;
  dormRooms?: Array<ModelsDormRoom>;
  id?: number;
  keyOrCard?: string;
  location?: number;
  loudness?: number;
  modeDoubleArea?: number;
  modeSingleArea?: number;
  name?: string;
  neighborhood?: ModelsNeighborhood;
  neighborhoodID?: number;
  numberBathrooms?: number;
  numberDoubles?: number;
  numberFlex?: number;
  numberSingles?: number;
  numberWashers?: number;
  satisfaction?: number;
  wifi?: number;
}

export interface ModelsDormFacts {
  averageDoublesArea?: number;
  averageLocation?: number;
  averageLoudness?: number;
  averageSatisfaction?: number;
  averageSinglesArea?: number;
  averageWifi?: number;
  biggestDouble?: ModelsDormRoom;
  biggestSingle?: ModelsDormRoom;
  capacity?: number;
  commonRoomAccessRatio?: number;
  doublesCount?: number;
  flexCount?: number;
  juniorCount?: number;
  keyOrCard?: string;
  modeDoublesArea?: number;
  modeSinglesArea?: number;
  seniorCount?: number;
  singlesCount?: number;
  smallestDouble?: ModelsDormRoom;
  smallestSingle?: ModelsDormRoom;
  sophomoreCount?: number;
  studentToBathroomRatio?: number;
  washersCount?: number;
}

export interface ModelsDormRoom {
  area?: number;
  bathroomDesc?: string;
  bedAdjustable?: boolean;
  closet?: string;
  commonRoomAccess?: boolean;
  commonRoomDesc?: string;
  dorm?: ModelsDorm;
  dormID?: number;
  dormtrakReviews?: Array<ModelsDormtrakReview>;
  faces?: string;
  floorNumber?: number;
  flooring?: string;
  hc?: boolean;
  id?: number;
  keyOrCard?: string;
  noise?: string;
  number?: string;
  picture?: string;
  privateBathroom?: boolean;
  roomType?: string;
  thermostatAccess?: boolean;
  users?: Array<ModelsUser>;
  walkthrough?: boolean;
}

export interface ModelsDormtrakRanking {
  bestLocation?: Array<ModelsDorm>;
  bestSatisfaction?: Array<ModelsDorm>;
  bestWifi?: Array<ModelsDorm>;
  biggestDoubles?: Array<ModelsDormRoom>;
  biggestSingles?: Array<ModelsDormRoom>;
  fewestBathrooms?: Array<ModelsDorm>;
  leastLoudness?: Array<ModelsDorm>;
  maxMeanDoubleSize?: Array<ModelsDorm>;
  maxMeanSingleSize?: Array<ModelsDorm>;
  minMeanDoubleSize?: Array<ModelsDorm>;
  minMeanSingleSize?: Array<ModelsDorm>;
  mostBathrooms?: Array<ModelsDorm>;
  mostDoubles?: Array<ModelsDorm>;
  mostLoudness?: Array<ModelsDorm>;
  mostSingles?: Array<ModelsDorm>;
  smallestDoubles?: Array<ModelsDormRoom>;
  smallestSingles?: Array<ModelsDormRoom>;
  worstLocation?: Array<ModelsDorm>;
  worstSatisfaction?: Array<ModelsDorm>;
  worstWifi?: Array<ModelsDorm>;
}

export interface ModelsDormtrakReview {
  bathroomDesc?: string;
  bedAdjustable?: boolean;
  closet?: string;
  comment?: string;
  commonRoomAccess?: boolean;
  commonRoomDesc?: string;
  createdTime?: string;
  dormRoom?: ModelsDormRoom;
  dormRoomID?: number;
  flooring?: string;
  id?: number;
  keyOrCard?: string;
  location?: number;
  loudness?: number;
  noise?: string;
  privateBathroom?: boolean;
  satisfaction?: number;
  thermostatAccess?: boolean;
  user?: ModelsUser;
  userID?: number;
  wifi?: number;
}

export interface ModelsEphcatch {
  createdTime?: string;
  id?: number;
  other?: any;
  otherID?: number;
  seen?: boolean;
  user?: any;
  userID?: number;
}

export interface ModelsEphcatcher {
  id?: number;
  liked?: boolean;
  name?: string;
  unixID?: string;
}

export interface ModelsEphmatchProfile {
  deleted?: boolean;
  description?: string;
  id?: number;
  locationCountry?: string;
  locationState?: string;
  locationTown?: string;
  locationVisible?: boolean;
  lookingFor?: string;
  matchMessage?: string;
  matched?: boolean;
  messagingPlatform?: string;
  messagingUsername?: string;
  relation?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsFactrakAgreement {
  agrees?: boolean;
  factrakSurvey?: ModelsFactrakSurvey;
  factrakSurveyID?: number;
  id?: number;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsFactrakSurvey {
  agreements?: Array<ModelsFactrakAgreement>;
  approachability?: number;
  canonicalCourse?: ModelsCourseCanonical;
  canonicalCourseID?: number;
  clientAgreement?: boolean;
  comment?: string;
  course?: ModelsCourse;
  courseFormat?: string;
  courseID?: number;
  courseLinkVerificationSource?: string;
  courseStimulating?: number;
  courseWorkload?: number;
  createdTime?: string;
  flagged?: boolean;
  gradeReceived?: string;
  id?: number;
  leadLecture?: number;
  mentalHealthSupport?: number;
  offering?: ModelsCourseOffering;
  offeringID?: number;
  outsideHelpfulness?: number;
  professor?: ModelsUser;
  professorID?: number;
  promoteDiscussion?: number;
  semesterSeason?: string;
  semesterYear?: number;
  totalAgree?: number;
  totalDisagree?: number;
  user?: ModelsUser;
  userCourseID?: number;
  userID?: number;
  wouldRecommendCourse?: boolean;
  wouldTakeAnother?: boolean;
}

export interface ModelsFactrakSurveyAvgRatings {
  avgApproachability?: number;
  avgCourseStimulating?: number;
  avgCourseWorkload?: number;
  avgLeadLecture?: number;
  avgMentalHealthSupport?: number;
  avgOutsideHelpfulness?: number;
  avgPromoteDiscussion?: number;
  avgWouldRecommendCourse?: number;
  avgWouldTakeAnother?: number;
  numApproachability?: number;
  numCourseStimulating?: number;
  numCourseWorkload?: number;
  numLeadLecture?: number;
  numMentalHealthSupport?: number;
  numOutsideHelpfulness?: number;
  numPromoteDiscussion?: number;
  numWouldRecommendCourse?: number;
  numWouldTakeAnother?: number;
}

export interface ModelsFeedback {
  adminNotes?: string;
  id?: number;
  issue?: string;
  notes?: string;
  preferredName?: string;
  priority?: any;
  url?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsFeedbackPriority {
  [key: string]: any;
}

export interface ModelsGoodrichMenuItem {
  available?: boolean;
  category?: string;
  description?: string;
  id?: number;
  price?: number;
  quantity?: number;
  quantityLimit?: boolean;
  title?: string;
  type?: string;
}

export interface ModelsGoodrichOrder {
  adminNotes?: string;
  comboDeal?: boolean;
  date?: string;
  id?: number;
  idNumber?: string;
  items?: Array<ModelsGoodrichOrderItem>;
  notes?: string;
  paymentMethod?: ModelsGoodrichPaymentMethod;
  phoneNumber?: string;
  status?: ModelsGoodrichOrderStatus;
  timeSlot?: string;
  totalPrice?: number;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsGoodrichOrderItem {
  id?: number;
  item?: ModelsGoodrichMenuItem;
  note?: string;
}

export interface ModelsGoodrichOrderStatus {
  [key: string]: any;
}

export interface ModelsGoodrichPaymentMethod {
  [key: string]: any;
}

export interface ModelsJobRun {
  args?: string;
  exitStatus?: number;
  finishedAt?: string;
  id?: number;
  inputFileName?: string;
  inputSha256?: string;
  invocationID?: string;
  jobName?: string;
  logPath?: string;
  runAt?: string;
  startedAt?: string;
  status?: string;
  trigger?: string;
  triggeredByUser?: ModelsUser;
  triggeredByUserID?: number;
  unitName?: string;
}

export interface ModelsListingType {
  [key: string]: any;
}

export interface ModelsModeratorTaskResolution {
  [key: string]: any;
}

export interface ModelsModeratorTaskType {
  [key: string]: any;
}

export interface ModelsNeighborhood {
  dorms?: Array<ModelsDorm>;
  id?: number;
  name?: string;
  trakked?: boolean;
}

export interface ModelsNeighborhoodFacts {
  juniorCount?: number;
  seniorCount?: number;
  sophomoreCount?: number;
}

export interface ModelsNotificationSettings {
  enableNotifications?: boolean;
  id?: number;
  salmonNotify?: boolean;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsNotificationToken {
  id?: number;
  token?: string;
  type?: string;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsOffice {
  id?: number;
  number?: string;
  users?: Array<ModelsUser>;
}

export interface ModelsPost {
  content?: string;
  createdTime?: string;
  discussion?: ModelsDiscussion;
  discussionID?: number;
  exUserName?: string;
  id?: number;
  user?: ModelsUser;
  userID?: number;
}

export interface ModelsTag {
  id?: number;
  name?: string;
  users?: Array<ModelsUser>;
}

export interface ModelsUser {
  admin?: boolean;
  areasOfStudy?: Array<ModelsAreaOfStudy>;
  atWilliams?: boolean;
  bannedUser?: any;
  campusPhoneEXT?: string;
  campusStatus?: string;
  cellPhone?: string;
  classYear?: number;
  department?: ModelsDepartment;
  departmentID?: number;
  dormRoom?: ModelsDormRoom;
  dormRoomID?: number;
  dormVisible?: boolean;
  dormtrakReviews?: Array<ModelsDormtrakReview>;
  entry?: string;
  ephcatchEligibility?: boolean;
  ephcatches?: Array<ModelsEphcatch>;
  ephmatchProfile?: any;
  factrakAdmin?: boolean;
  factrakAgreements?: Array<ModelsFactrakAgreement>;
  factrakScore?: number;
  factrakSurveyDeficit?: number;
  factrakSurveys?: Array<ModelsFactrakSurvey>;
  hasAcceptedDormtrakPolicy?: boolean;
  hasAcceptedFactrakPolicy?: boolean;
  homeCountry?: string;
  homePhone?: string;
  homeState?: string;
  homeTown?: string;
  homeVisible?: boolean;
  homeZip?: string;
  id?: number;
  major?: string;
  name?: string;
  nickname?: string;
  notificationSettings?: any;
  notificationTokens?: Array<ModelsNotificationToken>;
  offCampus?: boolean;
  offCycle?: boolean;
  office?: ModelsOffice;
  officeID?: number;
  onCampusSemester?: number;
  optOutEphcatch?: boolean;
  photoHidden?: boolean;
  pronoun?: string;
  pronounOverride?: string;
  suBox?: string;
  tags?: Array<ModelsTag>;
  title?: string;
  type?: string;
  unixID?: string;
  visible?: boolean;
  williamsEmail?: string;
  williamsID?: string;
}

export interface NotificationSettingsUpdateParams {
  enableNotifications?: boolean;
  salmonNotify?: boolean;
}

export interface NotificationTokenCreateParams {
  token?: string;
  type?: string;
}

export interface OldAuthResponse {
  expire?: string;
  token?: string;
}

export interface OldLoginParams {
  localIP?: boolean;
  password?: string;
  unixID?: string;
  useIP?: boolean;
}

export interface RegistryParam {
  default?: string;
  description?: string;
  enumValues?: Array<string>;
  name?: string;
  required?: boolean;
  type?: RegistryParamType;
}

export interface RegistryParamType {
  [key: string]: any;
}

export interface RegistrySchedule {
  onCalendar?: string;
}

export interface ResponsesGetUserResponseDepartment {
  id?: number;
  name?: string;
}

export interface ResponsesGetUserResponseDorm {
  id?: number;
  name?: string;
  neighborhoodID?: number;
}

export interface ResponsesGetUserResponseDormRoom {
  dorm?: ResponsesGetUserResponseDorm;
  dormID?: number;
  id?: number;
  number?: string;
  roomType?: string;
}

export interface ResponsesGetUserResponseOffice {
  id?: number;
  number?: string;
}

export interface ResponsesGetUserResponseTag {
  id?: number;
  name?: string;
}

export interface ResponsesGetUserResponseUser {
  admin?: boolean;
  atWilliams?: boolean;
  campusPhoneEXT?: string;
  campusStatus?: string;
  cellPhone?: string;
  classYear?: number;
  department?: ResponsesGetUserResponseDepartment;
  departmentID?: number;
  dormRoom?: ResponsesGetUserResponseDormRoom;
  dormRoomID?: number;
  dormVisible?: boolean;
  entry?: string;
  ephcatchEligibility?: boolean;
  factrakAdmin?: boolean;
  factrakSurveyDeficit?: number;
  hasAcceptedDormtrakPolicy?: boolean;
  hasAcceptedFactrakPolicy?: boolean;
  homeCountry?: string;
  homePhone?: string;
  homeState?: string;
  homeTown?: string;
  homeVisible?: boolean;
  homeZip?: string;
  id?: number;
  major?: string;
  name?: string;
  offCampus?: boolean;
  offCycle?: boolean;
  office?: ResponsesGetUserResponseOffice;
  officeID?: number;
  optOutEphcatch?: boolean;
  photoHidden?: boolean;
  pronoun?: string;
  pronounOverride?: string;
  suBox?: string;
  tags?: Array<ResponsesGetUserResponseTag>;
  title?: string;
  type?: string;
  unixID?: string;
  visible?: boolean;
  williamsEmail?: string;
  williamsID?: string;
}

export interface ResponsesListUsersResponseDepartment {
  id?: number;
  name?: string;
}

export interface ResponsesListUsersResponseDorm {
  id?: number;
  name?: string;
  neighborhoodID?: number;
}

export interface ResponsesListUsersResponseDormRoom {
  dorm?: ResponsesListUsersResponseDorm;
  dormID?: number;
  id?: number;
  number?: string;
  roomType?: string;
}

export interface ResponsesListUsersResponseOffice {
  id?: number;
  number?: string;
}

export interface ResponsesListUsersResponseTag {
  id?: number;
  name?: string;
}

export interface ResponsesListUsersResponseUser {
  admin?: boolean;
  atWilliams?: boolean;
  campusPhoneEXT?: string;
  campusStatus?: string;
  cellPhone?: string;
  classYear?: number;
  department?: ResponsesListUsersResponseDepartment;
  departmentID?: number;
  dormRoom?: ResponsesListUsersResponseDormRoom;
  dormRoomID?: number;
  dormVisible?: boolean;
  entry?: string;
  ephcatchEligibility?: boolean;
  factrakAdmin?: boolean;
  factrakSurveyDeficit?: number;
  hasAcceptedDormtrakPolicy?: boolean;
  hasAcceptedFactrakPolicy?: boolean;
  homeCountry?: string;
  homePhone?: string;
  homeState?: string;
  homeTown?: string;
  homeVisible?: boolean;
  homeZip?: string;
  id?: number;
  major?: string;
  name?: string;
  offCampus?: boolean;
  offCycle?: boolean;
  office?: ResponsesListUsersResponseOffice;
  officeID?: number;
  optOutEphcatch?: boolean;
  photoHidden?: boolean;
  pronoun?: string;
  pronounOverride?: string;
  suBox?: string;
  tags?: Array<ResponsesListUsersResponseTag>;
  title?: string;
  type?: string;
  unixID?: string;
  visible?: boolean;
  williamsEmail?: string;
  williamsID?: string;
}

export interface ServerHealthCheckResponse {
  ok?: boolean;
}

export interface ServicesBaseErrorResponse {
  error?: ServicesRespError;
  status?: number;
  updateToken?: boolean;
}

export interface ServicesRespError {
  errorCode?: number;
  errors?: Array<string>;
  message?: string;
}

export interface UserCreateTagRequestParams {
  tagName: string;
}

export interface UserUpdateUserParams {
  campusStatus?: string;
  dormVisible?: boolean;
  hasAcceptedDormtrakPolicy?: boolean;
  hasAcceptedFactrakPolicy?: boolean;
  homeVisible?: boolean;
  nickname?: string;
  offCycle?: boolean;
  optOutEphcatch?: boolean;
  pronounOverride?: string;
  visible?: boolean;
}

export interface UserUpdateUserTagsParams {
  tags?: Array<string>;
}

export interface WcfmNow {
  listeners?: number;
  live?: boolean;
  next?: WcfmShow;
  onAir?: WcfmShow;
  recent?: Array<WcfmTrack>;
  refreshAfter?: number;
  streamURL?: string;
  track?: WcfmTrack;
}

export interface WcfmShow {
  automated?: boolean;
  description?: string;
  djs?: Array<string>;
  end?: string;
  episodeName?: string;
  id?: number;
  image?: string;
  start?: string;
  title?: string;
}

export interface WcfmTrack {
  album?: string;
  artist?: string;
  end?: string;
  id?: number;
  image?: string;
  label?: string;
  song?: string;
  start?: string;
  year?: number;
}

export namespace BooktrakCreateBookListingParams {
  export enum ConditionEnum {
    Empty = '',
    POOR = 'POOR',
    FAIR = 'FAIR',
    GOOD = 'GOOD',
    VERYGOOD = 'VERY_GOOD',
    LIKENEW = 'LIKE_NEW',
    NEW = 'NEW',
  }
  export enum ListingTypeEnum {
    Empty = '',
    BUY = 'BUY',
    SELL = 'SELL',
  }
}

export namespace ModelsBookListing {
  export enum ConditionEnum {
    Empty = '',
    POOR = 'POOR',
    FAIR = 'FAIR',
    GOOD = 'GOOD',
    VERYGOOD = 'VERY_GOOD',
    LIKENEW = 'LIKE_NEW',
    NEW = 'NEW',
  }
  export enum ListingTypeEnum {
    Empty = '',
    BUY = 'BUY',
    SELL = 'SELL',
  }
}
