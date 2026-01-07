import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { KeywordChip } from "@/components/KeywordChip";
import { GraduationCap, Building2, Search, Users, ArrowRight, CheckCircle } from "lucide-react";
import { APP_NAME } from "@/config/env";

const features = [
  {
    icon: Search,
    title: "키워드 기반 매칭",
    description: "역량과 관심사를 키워드로 등록하고, 딱 맞는 파트너를 찾아보세요.",
  },
  {
    icon: Users,
    title: "효율적인 인재 탐색",
    description: "기업은 원하는 키워드로 학생을 검색하고 필터링할 수 있습니다.",
  },
  {
    icon: CheckCircle,
    title: "안전한 매칭 프로세스",
    description: "관리자 검토를 통해 신뢰할 수 있는 매칭을 보장합니다.",
  },
];

const sampleKeywords = [
  "React", "Python", "데이터분석", "UX디자인", "마케팅",
  "AI/ML", "백엔드", "프론트엔드", "기획", "영업",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-14">
        <div className="container px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-primary/10 text-primary text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              학생-기업 매칭 플랫폼
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              당신의 역량을<br />
              <span className="text-primary">키워드</span>로 연결합니다
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              학생은 자신의 역량을, 기업은 원하는 인재상을 키워드로 등록하세요.
              최적의 매칭을 도와드립니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  학생으로 시작하기
                </Button>
              </Link>
              <Link to="/signup?type=company">
                <Button variant="hero-outline" size="lg" className="w-full sm:w-auto">
                  <Building2 className="w-5 h-5 mr-2" />
                  기업으로 시작하기
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              이미 계정이 있으신가요?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                로그인
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Keywords Preview */}
      <section className="bg-muted/50 py-12">
        <div className="container px-4">
          <p className="text-center text-sm text-muted-foreground mb-6">
            인기 키워드
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {sampleKeywords.map((keyword) => (
              <KeywordChip key={keyword} keyword={keyword} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            어떻게 작동하나요?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-card border border-border rounded-lg p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">
                    Step {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            프로필을 등록하고 나에게 맞는 기회를 찾아보세요.
            무료로 가입할 수 있습니다.
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              무료로 가입하기
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">{APP_NAME}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              © 2025 {APP_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
