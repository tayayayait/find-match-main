import { useState } from "react";
import { Header } from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  getCompanies,
  getMatchRequests,
  getStudents,
  updateMatchRequestStatus,
  type MatchRequest,
  type MatchRequestStatus,
} from "@/store/demoStore";
import {
  ClipboardList,
  Building2,
  GraduationCap,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Hourglass,
} from "lucide-react";

const STATUS_LABELS: Record<
  MatchRequestStatus,
  { label: string; variant: "default" | "secondary" | "success" | "warning" | "outline" }
> = {
  pending: { label: "접수", variant: "warning" },
  reviewing: { label: "검토", variant: "secondary" },
  completed: { label: "완료", variant: "success" },
  rejected: { label: "반려", variant: "outline" },
};

export default function AdminRequestsPage() {
  const [selectedRequest, setSelectedRequest] = useState<MatchRequest | null>(null);

  const requests = getMatchRequests();
  const students = getStudents();
  const companies = getCompanies();

  const findStudent = (studentId: string) =>
    students.find((student) => student.id === studentId);
  const findCompany = (companyId: string) =>
    companies.find((company) => company.id === companyId);

  const handleStatusChange = (requestId: string, status: MatchRequestStatus) => {
    updateMatchRequestStatus(requestId, status);
    if (selectedRequest?.id === requestId) {
      setSelectedRequest({ ...selectedRequest, status });
    }
  };

  const renderStatusBadge = (status: MatchRequestStatus) => {
    const config = STATUS_LABELS[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <main className="pt-14">
        <div className="container px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">매칭 요청</h1>
              <p className="text-sm text-muted-foreground">
                총 {requests.length}건 · 데모 모드
              </p>
            </div>
          </div>

          {requests.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
              접수된 매칭 요청이 없습니다.
            </div>
          ) : (
            <div className="space-y-3">
              {requests.map((request) => {
                const student = findStudent(request.studentId);
                const company = findCompany(request.companyId);
                return (
                  <button
                    key={request.id}
                    type="button"
                    onClick={() => setSelectedRequest(request)}
                    className="w-full bg-card border border-border rounded-lg px-4 py-3 text-left transition-all hover:border-primary/30 hover:shadow-sm"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {company?.name ?? "기업 정보 없음"}{" "}
                          <ArrowRight className="inline-block w-3 h-3 mx-1 text-muted-foreground" />{" "}
                          {student?.name ?? "학생 정보 없음"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          요청 ID: {request.id} ·{" "}
                          {new Date(request.createdAt).toLocaleString("ko-KR")}
                        </p>
                      </div>
                      {renderStatusBadge(request.status)}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Dialog
        open={!!selectedRequest}
        onOpenChange={() => setSelectedRequest(null)}
      >
        <DialogContent className="max-w-[90%] sm:max-w-[540px] max-h-[80vh] overflow-y-auto rounded-lg">
          {selectedRequest && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold">요청 상세</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  요청 ID: {selectedRequest.id}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  {findCompany(selectedRequest.companyId)?.name ?? "기업 정보 없음"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="w-4 h-4" />
                  {findStudent(selectedRequest.studentId)?.name ?? "학생 정보 없음"}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {new Date(selectedRequest.createdAt).toLocaleString("ko-KR")}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    현재 상태
                  </h4>
                  {renderStatusBadge(selectedRequest.status)}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    상태 변경
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <Button
                      variant={selectedRequest.status === "pending" ? "default" : "outline"}
                      onClick={() => handleStatusChange(selectedRequest.id, "pending")}
                    >
                      <Hourglass className="w-4 h-4 mr-2" />
                      접수
                    </Button>
                    <Button
                      variant={selectedRequest.status === "reviewing" ? "default" : "outline"}
                      onClick={() => handleStatusChange(selectedRequest.id, "reviewing")}
                    >
                      검토
                    </Button>
                    <Button
                      variant={selectedRequest.status === "completed" ? "default" : "outline"}
                      onClick={() => handleStatusChange(selectedRequest.id, "completed")}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      완료
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
