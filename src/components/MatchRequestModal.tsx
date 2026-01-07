import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface MatchRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  studentName: string;
  isLoading?: boolean;
  isSuccess?: boolean;
}

export function MatchRequestModal({
  isOpen,
  onClose,
  onConfirm,
  studentName,
  isLoading = false,
  isSuccess = false,
}: MatchRequestModalProps) {
  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-[90%] sm:max-w-[400px] rounded-lg">
          <div className="flex flex-col items-center py-6 text-center">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
            <DialogTitle className="text-lg font-bold mb-2">
              매칭 요청 완료
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {studentName} 학생에 대한 매칭 요청이 관리자에게 전달되었습니다.
              <br />
              확인 후 연락드리겠습니다.
            </DialogDescription>
            <Button className="mt-6 w-full" onClick={onClose}>
              확인
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[90%] sm:max-w-[400px] rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">매칭 요청</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground pt-2">
            <span className="font-semibold text-foreground">{studentName}</span>{" "}
            학생에게 매칭을 요청하시겠습니까?
            <br />
            <br />
            요청이 전송되면 관리자가 검토 후 연락드립니다.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col sm:flex-row gap-2 mt-4">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={onClose}
            disabled={isLoading}
          >
            취소
          </Button>
          <Button
            className="w-full sm:w-auto"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "전송 중..." : "요청 전송"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}