import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, Building2, GraduationCap, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/config/env";
import { useAuth } from "@/context/AuthContext";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const userType = user?.role ?? null;
  const userName = user?.name ?? "";
  const isLoggedIn = isAuthenticated;

  const menuItems = {
    student: [
      { label: "기업 리스트", href: "/companies", icon: Building2 },
    ],
    company: [
      { label: "학생 검색", href: "/search", icon: Search },
    ],
    admin: [
      { label: "회원 관리", href: "/admin/members", icon: User },
      { label: "키워드 관리", href: "/admin/keywords", icon: Search },
      { label: "매칭 요청", href: "/admin/requests", icon: Building2 },
    ],
  };

  const currentMenuItems = userType ? menuItems[userType] : [];
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-background border-b border-border shadow-sm">
      <div className="container h-full flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground">{APP_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {currentMenuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{userName}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                로그아웃
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                로그인
              </Button>
              <Button size="sm" onClick={() => navigate("/signup")}>
                회원가입
              </Button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={cn(
          "fixed inset-0 top-14 z-40 bg-foreground/50 md:hidden transition-opacity",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMenuOpen(false)}
      />
      <nav
        className={cn(
          "fixed top-14 left-0 bottom-0 w-64 bg-background border-r border-border z-50 md:hidden transition-transform",
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 space-y-2">
          {isLoggedIn && (
            <div className="pb-4 mb-4 border-b border-border">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground capitalize">{userType}</p>
            </div>
          )}
          {currentMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors min-h-touch"
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon className="w-5 h-5 text-muted-foreground" />
                {item.label}
              </Link>
            );
          })}
          {isLoggedIn ? (
            <button
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full min-h-touch"
              onClick={() => {
                setIsMenuOpen(false);
                handleLogout();
              }}
            >
              <LogOut className="w-5 h-5" />
              로그아웃
            </button>
          ) : (
            <div className="pt-4 space-y-2">
              <Button className="w-full" onClick={() => navigate("/signup")}>
                회원가입
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate("/login")}>
                로그인
              </Button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
