import { useState } from "react";
import { Header } from "@/components/Header";
import { StudentCard } from "@/components/StudentCard";
import { CompanyCard } from "@/components/CompanyCard";
import { KeywordChipGroup } from "@/components/KeywordChip";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  deleteCompanyById,
  deleteStudentById,
  getCompanies,
  getStudents,
  type CompanyProfile,
  type StudentProfile,
} from "@/store/demoStore";
import {
  Briefcase,
  Building2,
  Calendar,
  FileText,
  Mail,
  MapPin,
  Trash2,
  Users,
} from "lucide-react";

export default function AdminMembersPage() {
  const [students, setStudents] = useState<StudentProfile[]>(getStudents());
  const [companies, setCompanies] = useState<CompanyProfile[]>(getCompanies());
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile | null>(null);

  const handleDeleteStudent = (studentId: string) => {
    if (!window.confirm("해당 학생 회원을 삭제하시겠습니까? (데모 전용)")) {
      return;
    }
    deleteStudentById(studentId);
    setStudents(getStudents());
    setSelectedStudent(null);
  };

  const handleDeleteCompany = (companyId: string) => {
    if (!window.confirm("해당 기업 회원을 삭제하시겠습니까? (데모 전용)")) {
      return;
    }
    deleteCompanyById(companyId);
    setCompanies(getCompanies());
    setSelectedCompany(null);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <main className="pt-14">
        <div className="container px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">회원 관리</h1>
              <p className="text-sm text-muted-foreground">
                총 {students.length + companies.length}명 · 데모 모드
              </p>
              <p className="text-xs text-muted-foreground">
                삭제는 데모 전용이며 새로고침 시 복구됩니다.
              </p>
            </div>
          </div>

          <Tabs defaultValue="students">
            <TabsList className="mb-4">
              <TabsTrigger value="students">학생 ({students.length})</TabsTrigger>
              <TabsTrigger value="companies">기업 ({companies.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="students">
              {students.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                  등록된 학생이 없습니다.
                </div>
              ) : (
                <div className="space-y-3">
                  {students.map((student) => (
                    <StudentCard
                      key={student.id}
                      {...student}
                      onClick={() => setSelectedStudent(student)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="companies">
              {companies.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                  등록된 기업이 없습니다.
                </div>
              ) : (
                <div className="space-y-3">
                  {companies.map((company) => (
                    <CompanyCard
                      key={company.id}
                      {...company}
                      onClick={() => setSelectedCompany(company)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Student Detail Modal */}
      <Dialog
        open={!!selectedStudent}
        onOpenChange={() => setSelectedStudent(null)}
      >
        <DialogContent className="max-w-[90%] sm:max-w-[520px] max-h-[80vh] overflow-y-auto rounded-lg">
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
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  {selectedStudent.email}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    자기소개
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedStudent.introduction || "소개가 없습니다."}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    보유 역량
                  </h4>
                  <KeywordChipGroup keywords={selectedStudent.keywords} />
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
                          <p className="font-medium text-foreground">{exp.title}</p>
                          <p className="text-muted-foreground">
                            {exp.company} · {exp.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-between">
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => setSelectedStudent(null)}>
                  닫기
                </Button>
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => handleDeleteStudent(selectedStudent.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  삭제
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Company Detail Modal */}
      <Dialog
        open={!!selectedCompany}
        onOpenChange={() => setSelectedCompany(null)}
      >
        <DialogContent className="max-w-[90%] sm:max-w-[520px] max-h-[80vh] overflow-y-auto rounded-lg">
          {selectedCompany && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-2xl font-bold text-muted-foreground">
                      {selectedCompany.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <DialogTitle className="text-lg font-bold">
                      {selectedCompany.name}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      {selectedCompany.industry}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {selectedCompany.location || "위치 미정"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  {selectedCompany.employeeCount || "규모 미정"}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    회사 소개
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedCompany.description || "소개가 없습니다."}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    관련 키워드
                  </h4>
                  <KeywordChipGroup keywords={selectedCompany.keywords} />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-between">
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => setSelectedCompany(null)}>
                  닫기
                </Button>
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => handleDeleteCompany(selectedCompany.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  삭제
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
