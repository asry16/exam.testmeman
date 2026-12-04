
// Dashboard preview data.
// Performance figures below are sample values from the supplied HTML design.
// Replace them with API data when the backend is connected.

export const dashboardConfig = {
  isDemo: true,
  studentName: "Debapriya",
  greetingSubtitle: "Your prep space",
  institution: "Institute of Engineering and Management, Kolkata",
  graduationYear: 2027,
  maxExams: 5,
  defaultExam: "GATE DA",
  selectedExams: ["GATE DA", "UGC NET"],
};

export const examOptions = [
  { name: "GATE DA", description: "Data Science & Artificial Intelligence", organizer: "GATE", examDate: null },
  { name: "GATE CS", description: "Computer Science & IT", organizer: "IIT (organising institute)" },
  { name: "UGC NET", description: "Lectureship and JRF", organizer: "NTA" },
  { name: "SSC CGL", description: "Combined Graduate Level", organizer: "Staff Selection Commission" },
  { name: "SSC CHSL", description: "Higher Secondary Level", organizer: "Staff Selection Commission" },
  { name: "SSC MTS", description: "Multi Tasking Staff", organizer: "Staff Selection Commission" },
  { name: "IBPS PO", description: "Probationary Officer", organizer: "IBPS" },
  { name: "IBPS Clerk", description: "Clerk", organizer: "IBPS" },
  { name: "SBI PO", description: "Probationary Officer", organizer: "State Bank of India" },
  { name: "SBI Clerk", description: "Junior Associate", organizer: "State Bank of India" },
  { name: "RRB NTPC", description: "Non-Technical Popular Categories", organizer: "Railway Recruitment Boards" },
  { name: "RRB Group D", description: "Level 1 posts", organizer: "Railway Recruitment Boards" },
  { name: "UPSC GS-I", description: "Civil Services Prelims, Paper I", organizer: "UPSC" },
  { name: "UPSC CSAT", description: "Civil Services Prelims, Paper II", organizer: "UPSC" },
  { name: "CDS", description: "Combined Defence Services", organizer: "UPSC" },
  { name: "NDA", description: "National Defence Academy", organizer: "UPSC" },
  { name: "CTET P-I", description: "Teaching, classes 1 to 5", organizer: "CBSE" },
  { name: "CTET P-II", description: "Teaching, classes 6 to 8", organizer: "CBSE" },
  { name: "JEE Main", description: "Engineering entrance", organizer: "NTA" },
  { name: "NEET UG", description: "Medical entrance", organizer: "NTA" },
  { name: "CUET", description: "University entrance", organizer: "NTA" },
  { name: "CAT", description: "Management entrance", organizer: "IIMs" },
  { name: "CA Accounts", description: "Accounting paper", organizer: "ICAI" },
  { name: "CSEET", description: "Company Secretary entrance", organizer: "ICSI" },
];

export const studyPlans = {
  15: [
    { title: "Review mistakes in Conditional probability", minutes: 5 },
    { title: "Attempt unfinished challenge questions", minutes: 4 },
    { title: "Practice General Aptitude questions", minutes: 6 },
  ],
  30: [
    { title: "Review mistakes in Conditional probability", minutes: 11 },
    { title: "Attempt unfinished challenge questions", minutes: 8 },
    { title: "Practice General Aptitude questions", minutes: 11 },
  ],
  60: [
    { title: "Review mistakes in Conditional probability", minutes: 21 },
    { title: "Attempt unfinished challenge questions", minutes: 15 },
    { title: "Practice General Aptitude questions", minutes: 24 },
  ],
};

export const targetMarkData = {
  remainingMarks: 11,
  estimatedStudyHours: 6.67,
  recommendations: [
    { topic: "Linear algebra", marksPerHour: 2.4 },
    { topic: "Probability", marksPerHour: 2.0 },
    { topic: "Calculus", marksPerHour: 1.3 },
    { topic: "Machine learning", marksPerHour: 0.9 },
    { topic: "Databases", marksPerHour: 0.6 },
  ],
};

export const topicGroups = [
  {
    subject: "Probability",
    strength: 0.71,
    topics: ["Bayes rule", "Conditional", "Distributions", "Expectation", "Variance", "Hypothesis tests", "Joint laws", "Sampling"],
  },
  {
    subject: "Linear algebra",
    strength: 0.63,
    topics: ["Eigenvalues", "Rank", "SVD", "Projections", "Determinants", "Vector spaces", "LU", "Orthogonality"],
  },
  {
    subject: "Calculus",
    strength: 0.47,
    topics: ["Limits", "Gradients", "Lagrange", "Convexity", "Series", "Integrals", "Hessians", "Taylor"],
  },
  {
    subject: "Machine learning",
    strength: 0.41,
    topics: ["Regression", "Bias variance", "SVM", "Trees", "Neural nets", "Clustering", "PCA", "Evaluation"],
  },
  {
    subject: "Databases",
    strength: 0.33,
    topics: ["SQL joins", "Normal forms", "Indexing", "Transactions", "ER models", "Warehousing", "OLAP", "Relational algebra"],
  },
  {
    subject: "Programming",
    strength: 0.58,
    topics: ["Arrays", "Recursion", "Sorting", "Graphs", "Dynamic programming", "Hashing", "Trees", "Complexity"],
  },
];

export const speedData = {
  questionCount: 55,
  bestRunDate: "14 Nov 2026",
  slowdownQuestions: "24–31",
  lostTime: "6 minutes 10 seconds",
  topic: "Probability",
};

export const marksLossData = {
  totalMarks: 19,
  testCount: 3,
  reasons: [
    { label: "Careless mistakes", marks: 9, advice: "Read the question twice, especially signs and units." },
    { label: "Ran out of time", marks: 6, advice: "If a question is still open after 2 minutes, skip it and come back." },
    { label: "Wrong guesses", marks: 4, advice: "A wrong MCQ costs marks. Guess only on numerical answer questions." },
  ],
};

export const examCategories = [
  {
    title: "SSC",
    exams: ["SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD", "SSC CPO"],
  },
  {
    title: "Banking & Insurance",
    exams: ["IBPS PO", "IBPS PO Mains", "IBPS Clerk", "SBI PO", "SBI Clerk"],
  },
  {
    title: "Railways",
    exams: ["RRB NTPC", "RRB Group D", "RRB ALP", "RPF", "RRB NTPC UG"],
  },
  {
    title: "UPSC & State PSC",
    exams: ["UPSC GS-I", "UPSC CSAT", "UPSC Civil Services Prelims", "UPSC CAPF AC", "UPSC EPFO Enforcement Officer"],
  },
  {
    title: "Teaching",
    exams: ["CTET P-I", "CTET P-II", "DSSSB TGT", "UGC NET", "KVS TGT"],
  },
  {
    title: "Commerce & CA",
    exams: ["CA Accounts", "CA Law", "CA QA", "CA Eco", "CSEET"],
  },
];
