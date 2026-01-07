import { useState } from "react";
import { Header } from "@/components/Header";
import { CompanyCard } from "@/components/CompanyCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { KeywordChipGroup } from "@/components/KeywordChip";
import { Building2, MapPin, Briefcase } from "lucide-react";
import { getCompanies, type CompanyProfile } from "@/store/demoStore";

export default function CompanyListPage() {
  const companies = getCompanies();
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile | null>(null);

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />

      <main className="pt-14">
        <div className="container px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">기업 리스트</h1>
              <p className="text-sm text-muted-foreground">
                {companies.length}개 기업
              </p>
              <p className="text-xs text-muted-foreground">매칭 요청 없음</p>
            </div>
          </div>

          <div className="space-y-3">
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                {...company}
                onClick={() => setSelectedCompany(company)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Company Detail Modal */}
      <Dialog
        open={!!selectedCompany}
        onOpenChange={() => setSelectedCompany(null)}
      >
        <DialogContent className="max-w-[90%] sm:max-w-[500px] max-h-[80vh] overflow-y-auto rounded-lg">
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
                  {selectedCompany.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  {selectedCompany.employeeCount}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    기업 소개
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedCompany.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    관련 키워드
                  </h4>
                  <KeywordChipGroup keywords={selectedCompany.keywords} />
                </div>
              </div>

              <div className="mt-6">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedCompany(null)}
                >
                  닫기
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
