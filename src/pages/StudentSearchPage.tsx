import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { StudentCard } from "@/components/StudentCard";
import { KeywordChip } from "@/components/KeywordChip";
import { MatchRequestModal } from "@/components/MatchRequestModal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { KeywordChipGroup } from "@/components/KeywordChip";
import { Search, GraduationCap, Calendar, FileText } from "lucide-react";
import {
  createMatchRequest,
  getCompanies,
  getKeywords,
  getStudents,
  type StudentProfile,
} from "@/store/demoStore";
import { useAuth } from "@/context/AuthContext";
import { ADMIN_EMAIL } from "@/config/env";

type StudentMatch = StudentProfile & { matchCount: number };

export default function StudentSearchPage() {
  const { user } = useAuth();
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentMatch | null>(null);
  const [matchModalOpen, setMatchModalOpen] = useState(false);
  const [matchSuccess, setMatchSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const allKeywords = getKeywords().map((keyword) => keyword.label);
  const students = getStudents();
  const companies = getCompanies();

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(keyword)
        ? prev.filter((k) => k !== keyword)
        : [...prev, keyword]
    );
  };

  const filteredStudents = useMemo(() => {
    if (selectedKeywords.length === 0) return [];

    return students
      .map((student) => ({
        ...student,
        matchCount: student.keywords.filter((k) =>
          selectedKeywords.includes(k)
        ).length,
      }))
      .filter((student) => student.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount);
  }, [selectedKeywords, students]);

  const handleMatchRequest = () => {
    if (!selectedStudent || !user || user.role !== "company" || !user.profileId) {
      return;
    }

    setIsLoading(true);

    const request = createMatchRequest(user.profileId, selectedStudent.id);
    const company = companies.find((item) => item.id === user.profileId);
    const companyName = company?.name ?? user.name ?? "기업";
    const subject = `[매칭 요청] ${companyName} → ${selectedStudent.name}`;
    const body = [
      "관리자님께,",
      "",
      "다음과 같이 매칭 요청이 생성되었습니다.",
      "",
      `- 요청 ID: ${request.id}`,
      `- 회사: ${companyName}`,
      `- 담당자: ${user.name} (${user.email})`,
      `- 학생: ${selectedStudent.name} (${selectedStudent.email})`,
      `- 학교/전공: ${selectedStudent.university} / ${selectedStudent.major}`,
      `- 선택 키워드: ${selectedKeywords.join(", ") || "없음"}`,
      `- 매칭 수: ${selectedStudent.matchCount}`,
      `- 요청 시각: ${new Date().toLocaleString("ko-KR")}`,
      "",
      "(데모 모드)",
    ].join("\n");

    const mailto = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      body,
    )}`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(`Subject: ${subject}\n\n${body}`)
        .catch(() => undefined);
    }

    window.location.href = mailto;

    setIsLoading(false);
    setMatchSuccess(true);
  };

  const closeMatchModal = () => {
    setMatchModalOpen(false);
    setMatchSuccess(false);
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />

      <main className="pt-14">
        <div className="container px-4 py-6">
          {/* Search Section */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Search className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">
                  키워드로 학생 검색
                </h1>
                <p className="text-sm text-muted-foreground">
                  원하는 역량 키워드를 선택하세요
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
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
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">
                    {selectedKeywords.length}
                  </span>
                  개 키워드 선택됨
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedKeywords([])}
                >
                  초기화
                </Button>
              </div>
            )}
          </div>

          {/* Results */}
          {selectedKeywords.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                키워드를 선택하면 학생 리스트가 표시됩니다
              </p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                선택한 키워드에 해당하는 학생이 없습니다
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {filteredStudents.length}
                  </span>
                  명의 학생 검색됨
                </p>
              </div>
              <div className="space-y-3">
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    {...student}
                    onClick={() => setSelectedStudent(student)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Student Detail Modal */}
      <Dialog
        open={!!selectedStudent && !matchModalOpen}
        onOpenChange={() => setSelectedStudent(null)}
      >
        <DialogContent className="max-w-[90%] sm:max-w-[500px] max-h-[80vh] overflow-y-auto rounded-lg">
          {selectedStudent && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-2xl font-bold text-muted-foreground">
                      {selectedStudent.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <DialogTitle className="text-lg font-bold">
                      {selectedStudent.name}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      {selectedStudent.university} · {selectedStudent.major}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    자기소개
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedStudent.introduction}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    보유 역량
                  </h4>
                  <KeywordChipGroup
                    keywords={selectedStudent.keywords}
                    selectedKeywords={selectedKeywords}
                  />
                </div>

                {selectedStudent.experience.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      경험
                    </h4>
                    <div className="space-y-2">
                      {selectedStudent.experience.map((exp, idx) => (
                        <div
                          key={idx}
                          className="bg-muted/50 rounded-lg p-3 text-sm"
                        >
                          <p className="font-medium text-foreground">
                            {exp.title}
                          </p>
                          <p className="text-muted-foreground">
                            {exp.company} · {exp.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2">
                <Button
                  className="w-full"
                  onClick={() => setMatchModalOpen(true)}
                >
                  매칭 요청하기
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedStudent(null)}
                >
                  닫기
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Match Request Modal */}
      {selectedStudent && (
        <MatchRequestModal
          isOpen={matchModalOpen}
          onClose={closeMatchModal}
          onConfirm={handleMatchRequest}
          studentName={selectedStudent.name}
          isLoading={isLoading}
          isSuccess={matchSuccess}
        />
      )}
    </div>
  );
}
