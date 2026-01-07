import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { KeywordChip } from "@/components/KeywordChip";
import { GraduationCap, Building2, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { getKeywords } from "@/store/demoStore";
import { useAuth } from "@/context/AuthContext";

type UserType = "student" | "company";

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") === "company" ? "company" : "student";
  
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<UserType>(initialType);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [affiliation, setAffiliation] = useState(""); // 학교 or 기업명
  const [introduction, setIntroduction] = useState("");
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [error, setError] = useState("");

  const allKeywords = getKeywords().map((keyword) => keyword.label);

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(keyword)
        ? prev.filter((k) => k !== keyword)
        : [...prev, keyword]
    );
  };

  const handleSubmit = () => {
    setError("");
    const result = signup({
      role: userType,
      email,
      password,
      name,
      affiliation,
      introduction,
      keywords: selectedKeywords,
    });
    if (!result.ok) {
      setError(result.error ?? "회원가입에 실패했습니다.");
      return;
    }
    navigate(userType === "student" ? "/companies" : "/search");
  };

  const canProceedStep1 = email && password && name && affiliation;
  const canProceedStep2 = selectedKeywords.length > 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-border flex items-center px-4">
        <button
          onClick={() => (step === 1 ? navigate("/") : setStep(1))}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">{step === 1 ? "홈으로" : "이전"}</span>
        </button>
      </header>

      <main className="flex-1 container px-4 py-8 max-w-md mx-auto">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
              step >= 1
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {step > 1 ? <Check className="w-4 h-4" /> : "1"}
          </div>
          <div
            className={cn(
              "flex-1 h-1 rounded",
              step > 1 ? "bg-primary" : "bg-muted"
            )}
          />
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
              step >= 2
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            2
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                회원가입
              </h1>
              <p className="text-muted-foreground">
                계정 정보를 입력해주세요
              </p>
            </div>

            {/* User Type Selection */}
            <div>
              <Label className="text-sm font-medium mb-3 block">
                계정 유형
              </Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUserType("student")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                    userType === "student"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <GraduationCap
                    className={cn(
                      "w-6 h-6",
                      userType === "student"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-medium",
                      userType === "student"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    학생
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType("company")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                    userType === "company"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <Building2
                    className={cn(
                      "w-6 h-6",
                      userType === "company"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-medium",
                      userType === "company"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    기업
                  </span>
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium">
                  이메일
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium">
                  비밀번호
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="8자 이상 입력"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="name" className="text-sm font-medium">
                  {userType === "student" ? "이름" : "담당자명"}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={userType === "student" ? "홍길동" : "담당자 이름"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="affiliation" className="text-sm font-medium">
                  {userType === "student" ? "학교" : "기업명"}
                </Label>
                <Input
                  id="affiliation"
                  type="text"
                  placeholder={
                    userType === "student" ? "서울대학교" : "(주)테크스타트업"
                  }
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="introduction" className="text-sm font-medium">
                  {userType === "student" ? "자기소개" : "회사 소개"}
                </Label>
                <Textarea
                  id="introduction"
                  placeholder={
                    userType === "student"
                      ? "간단한 소개를 입력해주세요"
                      : "회사 소개를 입력해주세요"
                  }
                  value={introduction}
                  onChange={(e) => setIntroduction(e.target.value)}
                  className="mt-1.5"
                />
              </div>
            </div>

            <Button
              className="w-full"
              disabled={!canProceedStep1}
              onClick={() => setStep(2)}
            >
              다음
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              이미 계정이 있으신가요?{" "}
              <Link to="/login" className="text-primary hover:underline">
                로그인
              </Link>
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                키워드 선택
              </h1>
              <p className="text-muted-foreground">
                {userType === "student"
                  ? "보유한 역량과 관심 분야를 선택해주세요"
                  : "원하는 인재상의 키워드를 선택해주세요"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {allKeywords.map((keyword) => (
                <KeywordChip
                  key={keyword}
                  keyword={keyword}
                  selected={selectedKeywords.includes(keyword)}
                  selectable
                  onClick={() => toggleKeyword(keyword)}
                />
              ))}
            </div>

            {selectedKeywords.length > 0 && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">
                  {selectedKeywords.length}
                </span>
                개 선택됨
              </p>
            )}

            <Button
              className="w-full"
              disabled={!canProceedStep2}
              onClick={handleSubmit}
            >
              가입 완료
              <Check className="w-4 h-4 ml-2" />
            </Button>
            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
