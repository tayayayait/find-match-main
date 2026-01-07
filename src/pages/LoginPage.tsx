import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/store/demoStore";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get("role");
  const initialRole: UserRole =
    roleParam === "company" || roleParam === "admin" ? roleParam : "student";
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = login(email, password);
    setIsLoading(false);

    if (!result.ok || !result.user) {
      setError(result.error ?? "로그인에 실패했습니다.");
      return;
    }

    if (result.user.role !== selectedRole) {
      logout();
      setError("선택한 계정 유형과 일치하지 않습니다.");
      return;
    }

    const nextPath =
      result.user.role === "student"
        ? "/companies"
        : result.user.role === "company"
          ? "/search"
          : "/admin/requests";

    navigate(nextPath);
  };

  const canSubmit = email && password;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-foreground">로그인</h1>
          <p className="mt-2 text-muted-foreground">
            계정에 로그인하세요
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-sm font-medium mb-3 block">계정 유형</Label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedRole("student")}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border-2 px-2 py-3 text-xs transition-all",
                  selectedRole === "student"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                )}
              >
                <GraduationCap className="h-4 w-4" />
                학생
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole("company")}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border-2 px-2 py-3 text-xs transition-all",
                  selectedRole === "company"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                )}
              >
                <Building2 className="h-4 w-4" />
                기업
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole("admin")}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border-2 px-2 py-3 text-xs transition-all",
                  selectedRole === "admin"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                )}
              >
                <ShieldCheck className="h-4 w-4" />
                관리자
              </button>
            </div>
          </div>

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
              autoComplete="email"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-sm font-medium">
              비밀번호
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5"
              autoComplete="current-password"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={!canSubmit || isLoading}
          >
            {isLoading ? "로그인 중..." : "로그인"}
          </Button>
          {error && <p className="text-sm text-destructive text-center">{error}</p>}
        </form>

        <p className="text-center text-sm text-muted-foreground">
          계정이 없으신가요?{" "}
          <Link to="/signup" className="text-primary hover:underline font-medium">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
