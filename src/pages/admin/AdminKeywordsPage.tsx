import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addKeyword,
  deleteKeywordById,
  getKeywords,
  moveKeyword,
  sortKeywords,
  type Keyword,
} from "@/store/demoStore";
import { ArrowDown, ArrowUp, Tags, Trash2 } from "lucide-react";

export default function AdminKeywordsPage() {
  const [keywords, setKeywords] = useState<Keyword[]>(getKeywords());
  const [newKeyword, setNewKeyword] = useState("");
  const [error, setError] = useState("");

  const refreshKeywords = () => {
    setKeywords(getKeywords());
  };

  const handleAdd = () => {
    const result = addKeyword(newKeyword);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setNewKeyword("");
    setError("");
    refreshKeywords();
  };

  const handleDelete = (keywordId: string) => {
    if (!window.confirm("해당 키워드를 삭제하시겠습니까? (데모 전용)")) {
      return;
    }
    deleteKeywordById(keywordId);
    refreshKeywords();
  };

  const handleMove = (keywordId: string, direction: "up" | "down") => {
    moveKeyword(keywordId, direction);
    refreshKeywords();
  };

  const handleSort = () => {
    sortKeywords();
    refreshKeywords();
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <main className="pt-14">
        <div className="container px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Tags className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">키워드 관리</h1>
              <p className="text-sm text-muted-foreground">총 {keywords.length}개 · 데모 모드</p>
              <p className="text-xs text-muted-foreground">
                새로고침 시 초기화됩니다.
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 mb-4 space-y-3">
            <div>
              <label htmlFor="keyword" className="text-sm font-medium">
                새 키워드 추가
              </label>
              <div className="mt-2 flex gap-2">
                <Input
                  id="keyword"
                  value={newKeyword}
                  placeholder="예: 데이터분석"
                  onChange={(event) => setNewKeyword(event.target.value)}
                />
                <Button type="button" onClick={handleAdd}>
                  추가
                </Button>
              </div>
              {error && (
                <p className="mt-2 text-sm text-destructive">{error}</p>
              )}
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                추가/삭제/정렬은 즉시 반영됩니다.
              </p>
              <Button variant="outline" size="sm" onClick={handleSort}>
                가나다순 정렬
              </Button>
            </div>
          </div>

          {keywords.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
              등록된 키워드가 없습니다.
            </div>
          ) : (
            <div className="space-y-2">
              {keywords.map((keyword, index) => (
                <div
                  key={keyword.id}
                  className="bg-card border border-border rounded-lg px-4 py-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {index + 1}. {keyword.label}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMove(keyword.id, "up")}
                      disabled={index === 0}
                      aria-label="위로 이동"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMove(keyword.id, "down")}
                      disabled={index === keywords.length - 1}
                      aria-label="아래로 이동"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(keyword.id)}
                      aria-label="키워드 삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
