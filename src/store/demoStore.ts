import { ADMIN_EMAIL } from "@/config/env";

export type UserRole = "student" | "company" | "admin";

export type Keyword = {
  id: string;
  label: string;
};

export type StudentExperience = {
  title: string;
  company: string;
  period: string;
};

export type StudentProfile = {
  id: string;
  name: string;
  university: string;
  major: string;
  email: string;
  introduction: string;
  keywords: string[];
  experience: StudentExperience[];
  createdAt: string;
};

export type CompanyProfile = {
  id: string;
  name: string;
  industry: string;
  location: string;
  description: string;
  keywords: string[];
  website: string;
  employeeCount: string;
  createdAt: string;
};

export type MatchRequestStatus = "pending" | "reviewing" | "completed" | "rejected";

export type MatchRequest = {
  id: string;
  companyId: string;
  studentId: string;
  status: MatchRequestStatus;
  createdAt: string;
  note?: string;
};

export type User = {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  profileId?: string;
  createdAt: string;
};

export type DemoStore = {
  keywords: Keyword[];
  students: StudentProfile[];
  companies: CompanyProfile[];
  matchRequests: MatchRequest[];
  users: User[];
};

const nowIso = () => new Date().toISOString();

let idCounter = 0;
const createId = (prefix: string) => {
  idCounter += 1;
  return `${prefix}_${idCounter}`;
};

const seedKeywords = [
  "React",
  "Python",
  "Node.js",
  "TypeScript",
  "데이터분석",
  "UX디자인",
  "마케팅",
  "AI/ML",
  "백엔드",
  "프론트엔드",
  "기획",
  "Java",
  "Figma",
  "영업",
  "통계",
  "스타트업",
  "핀테크",
  "브랜딩",
  "보안",
];

const keywords: Keyword[] = seedKeywords.map((label) => ({
  id: createId("keyword"),
  label,
}));

const students: StudentProfile[] = [
  {
    id: createId("student"),
    name: "김철수",
    university: "서울대학교",
    major: "컴퓨터공학",
    email: "student1@example.com",
    introduction:
      "프론트엔드 개발에 관심이 많은 학생입니다. React와 TypeScript를 주로 사용하며, 사용자 경험을 개선하는 데 관심이 있습니다.",
    keywords: ["React", "TypeScript", "프론트엔드", "UX디자인"],
    experience: [
      { title: "웹 개발 인턴", company: "A기업", period: "2024.01 - 2024.06" },
    ],
    createdAt: nowIso(),
  },
  {
    id: createId("student"),
    name: "이영희",
    university: "연세대학교",
    major: "산업공학",
    email: "student2@example.com",
    introduction:
      "데이터 분석과 AI에 관심이 많습니다. Python과 R을 활용한 분석 프로젝트 경험이 있습니다.",
    keywords: ["Python", "데이터분석", "AI/ML", "통계"],
    experience: [
      { title: "데이터 분석 프로젝트", company: "학교 연구실", period: "2023.06 - 2024.02" },
    ],
    createdAt: nowIso(),
  },
  {
    id: createId("student"),
    name: "박지민",
    university: "고려대학교",
    major: "경영학",
    email: "student3@example.com",
    introduction: "마케팅과 기획 분야에서 경험을 쌓고 싶습니다.",
    keywords: ["마케팅", "기획", "영업"],
    experience: [],
    createdAt: nowIso(),
  },
  {
    id: createId("student"),
    name: "최민수",
    university: "KAIST",
    major: "전자공학",
    email: "student4@example.com",
    introduction: "핀테크 개발에 목표를 두고 있습니다.",
    keywords: ["React", "Node.js", "TypeScript", "백엔드", "프론트엔드"],
    experience: [
      { title: "백엔드 개발", company: "B핀테크", period: "2023.07 - 2023.12" },
    ],
    createdAt: nowIso(),
  },
];

const companies: CompanyProfile[] = [
  {
    id: createId("company"),
    name: "테크스타트업",
    industry: "IT/소프트웨어",
    location: "서울 강남구",
    description:
      "혁신적인 기술로 세상을 바꾸는 스타트업입니다. React, Node.js 기반의 서비스를 개발하고 있습니다.",
    keywords: ["React", "Node.js", "TypeScript", "스타트업"],
    website: "https://example.com",
    employeeCount: "10-50명",
    createdAt: nowIso(),
  },
  {
    id: createId("company"),
    name: "데이터분석연구소",
    industry: "데이터/AI",
    location: "서울 서초구",
    description: "빅데이터와 AI를 활용한 인사이트를 제공합니다.",
    keywords: ["Python", "데이터분석", "AI/ML", "통계"],
    website: "https://example.com",
    employeeCount: "50-100명",
    createdAt: nowIso(),
  },
  {
    id: createId("company"),
    name: "크리에이티브랩",
    industry: "UX/디자인",
    location: "서울 마포구",
    description: "브랜드와 제품의 사용자 경험을 설계합니다.",
    keywords: ["UX디자인", "마케팅", "브랜딩", "Figma"],
    website: "https://example.com",
    employeeCount: "10-30명",
    createdAt: nowIso(),
  },
  {
    id: createId("company"),
    name: "핀테크솔루션",
    industry: "금융/핀테크",
    location: "서울 영등포구",
    description: "핀테크 기반 결제/정산 솔루션을 제공합니다.",
    keywords: ["핀테크", "데이터분석", "보안", "기획"],
    website: "https://example.com",
    employeeCount: "100-500명",
    createdAt: nowIso(),
  },
];

const users: User[] = [
  {
    id: createId("user"),
    email: ADMIN_EMAIL,
    password: "admin1234",
    name: "관리자",
    role: "admin",
    createdAt: nowIso(),
  },
  ...students.map((student) => ({
    id: createId("user"),
    email: student.email,
    password: "demo1234",
    name: student.name,
    role: "student" as const,
    profileId: student.id,
    createdAt: nowIso(),
  })),
  ...companies.map((company, index) => ({
    id: createId("user"),
    email: `company${index + 1}@example.com`,
    password: "demo1234",
    name: `${company.name} 담당자`,
    role: "company" as const,
    profileId: company.id,
    createdAt: nowIso(),
  })),
];

const demoStore: DemoStore = {
  keywords,
  students,
  companies,
  matchRequests: [],
  users,
};

const clone = <T,>(data: T): T => JSON.parse(JSON.stringify(data));

export const getDemoStoreSnapshot = () => clone(demoStore);

export const getKeywords = () => clone(demoStore.keywords);
export const getStudents = () => clone(demoStore.students);
export const getCompanies = () => clone(demoStore.companies);
export const getMatchRequests = () => clone(demoStore.matchRequests);
export const getUsers = () => clone(demoStore.users);

export type KeywordResult =
  | { ok: true; keyword: Keyword }
  | { ok: false; error: string };

export const addKeyword = (label: string): KeywordResult => {
  const trimmed = label.trim();
  if (!trimmed) {
    return { ok: false, error: "키워드를 입력해주세요." };
  }
  const exists = demoStore.keywords.some(
    (keyword) => keyword.label.toLowerCase() === trimmed.toLowerCase(),
  );
  if (exists) {
    return { ok: false, error: "이미 존재하는 키워드입니다." };
  }
  const keyword: Keyword = { id: createId("keyword"), label: trimmed };
  demoStore.keywords.push(keyword);
  return { ok: true, keyword: clone(keyword) };
};

export const deleteKeywordById = (keywordId: string) => {
  const keyword = demoStore.keywords.find((item) => item.id === keywordId);
  if (!keyword) {
    return;
  }
  demoStore.keywords = demoStore.keywords.filter((item) => item.id !== keywordId);
  const label = keyword.label;
  demoStore.students = demoStore.students.map((student) => ({
    ...student,
    keywords: student.keywords.filter((item) => item !== label),
  }));
  demoStore.companies = demoStore.companies.map((company) => ({
    ...company,
    keywords: company.keywords.filter((item) => item !== label),
  }));
};

export const moveKeyword = (keywordId: string, direction: "up" | "down") => {
  const currentIndex = demoStore.keywords.findIndex((item) => item.id === keywordId);
  if (currentIndex < 0) {
    return;
  }
  const nextIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
  if (nextIndex < 0 || nextIndex >= demoStore.keywords.length) {
    return;
  }
  const nextKeywords = [...demoStore.keywords];
  const [removed] = nextKeywords.splice(currentIndex, 1);
  nextKeywords.splice(nextIndex, 0, removed);
  demoStore.keywords = nextKeywords;
};

export const sortKeywords = () => {
  demoStore.keywords = [...demoStore.keywords].sort((a, b) =>
    a.label.localeCompare(b.label, "ko-KR"),
  );
};

export const findUserByEmail = (email: string) =>
  demoStore.users.find((user) => user.email.toLowerCase() === email.toLowerCase());

export const findUserById = (id: string) => demoStore.users.find((user) => user.id === id);

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

export const loginWithEmail = (email: string, password: string): LoginResult => {
  const user = findUserByEmail(email);
  if (!user) {
    return { ok: false, error: "등록된 계정을 찾을 수 없습니다." };
  }
  if (user.password !== password) {
    return { ok: false, error: "비밀번호가 올바르지 않습니다." };
  }
  return { ok: true, user: clone(user) };
};

export type SignupInput = {
  role: UserRole;
  email: string;
  password: string;
  name: string;
  affiliation: string;
  introduction?: string;
  keywords: string[];
};

export type SignupResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

export const signupUser = (input: SignupInput): SignupResult => {
  const existing = findUserByEmail(input.email);
  if (existing) {
    return { ok: false, error: "이미 사용 중인 이메일입니다." };
  }

  const createdAt = nowIso();
  let profileId: string | undefined;

  if (input.role === "student") {
    const student: StudentProfile = {
      id: createId("student"),
      name: input.name,
      university: input.affiliation,
      major: "미정",
      email: input.email,
      introduction: input.introduction ?? "",
      keywords: input.keywords,
      experience: [],
      createdAt,
    };
    demoStore.students.unshift(student);
    profileId = student.id;
  }

  if (input.role === "company") {
    const company: CompanyProfile = {
      id: createId("company"),
      name: input.affiliation,
      industry: "미정",
      location: "",
      description: input.introduction ?? "",
      keywords: input.keywords,
      website: "",
      employeeCount: "",
      createdAt,
    };
    demoStore.companies.unshift(company);
    profileId = company.id;
  }

  const user: User = {
    id: createId("user"),
    email: input.email,
    password: input.password,
    name: input.name,
    role: input.role,
    profileId,
    createdAt,
  };

  demoStore.users.unshift(user);
  return { ok: true, user: clone(user) };
};

export const createMatchRequest = (companyId: string, studentId: string) => {
  const request: MatchRequest = {
    id: createId("request"),
    companyId,
    studentId,
    status: "pending",
    createdAt: nowIso(),
  };
  demoStore.matchRequests.unshift(request);
  return clone(request);
};

export const updateMatchRequestStatus = (
  requestId: string,
  status: MatchRequestStatus,
) => {
  const request = demoStore.matchRequests.find((item) => item.id === requestId);
  if (!request) {
    return;
  }
  request.status = status;
};

export const deleteStudentById = (studentId: string) => {
  demoStore.students = demoStore.students.filter((student) => student.id !== studentId);
  demoStore.users = demoStore.users.filter((user) => user.profileId !== studentId);
  demoStore.matchRequests = demoStore.matchRequests.filter(
    (request) => request.studentId !== studentId,
  );
};

export const deleteCompanyById = (companyId: string) => {
  demoStore.companies = demoStore.companies.filter((company) => company.id !== companyId);
  demoStore.users = demoStore.users.filter((user) => user.profileId !== companyId);
  demoStore.matchRequests = demoStore.matchRequests.filter(
    (request) => request.companyId !== companyId,
  );
};
