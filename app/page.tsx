"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Pencil, Trash2, LogOut, X } from "lucide-react";

interface User {
  id: string;
  email: string;
  name: string;
}

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [memos, setMemos] = useState<Memo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingMemo, setEditingMemo] = useState<Memo | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "" });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/auth/me");

      if (!response.ok) {
        router.push("/login");
        return;
      }

      const data = await response.json();
      setUser(data.user);
      loadMemos();
    } catch (err) {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  const loadMemos = async () => {
    try {
      const response = await fetch("/api/memos");
      const data = await response.json();
      setMemos(data.memos);
    } catch (err) {
      console.error("Failed to load memos:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleCreateMemo = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/memos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ title: "", content: "" });
        setIsCreating(false);
        loadMemos();
      }
    } catch (err) {
      console.error("Failed to create memo:", err);
    }
  };

  const handleUpdateMemo = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingMemo) return;

    try {
      const response = await fetch(`/api/memos/${editingMemo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ title: "", content: "" });
        setEditingMemo(null);
        loadMemos();
      }
    } catch (err) {
      console.error("Failed to update memo:", err);
    }
  };

  const handleDeleteMemo = async (id: string) => {
    if (!confirm("정말로 이 메모를 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(`/api/memos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        loadMemos();
      }
    } catch (err) {
      console.error("Failed to delete memo:", err);
    }
  };

  const startEdit = (memo: Memo) => {
    setEditingMemo(memo);
    setFormData({ title: memo.title, content: memo.content });
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingMemo(null);
    setFormData({ title: "", content: "" });
  };

  const startCreate = () => {
    setIsCreating(true);
    setEditingMemo(null);
    setFormData({ title: "", content: "" });
  };

  const cancelCreate = () => {
    setIsCreating(false);
    setFormData({ title: "", content: "" });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">메모 앱</h1>
            <p className="text-sm text-muted-foreground">
              안녕하세요, {user?.name}님
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 메모 작성/수정 폼 */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {editingMemo ? "메모 수정" : "새 메모"}
                  </CardTitle>
                  {(isCreating || editingMemo) && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={editingMemo ? cancelEdit : cancelCreate}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <form onSubmit={editingMemo ? handleUpdateMemo : handleCreateMemo}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">제목</Label>
                    <Input
                      id="title"
                      placeholder="메모 제목"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="content">내용</Label>
                    <Textarea
                      id="content"
                      placeholder="메모 내용"
                      value={formData.content}
                      onChange={(e) =>
                        setFormData({ ...formData, content: e.target.value })
                      }
                      rows={8}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">
                    {editingMemo ? "수정하기" : "만들기"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>

          {/* 메모 목록 */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                내 메모 ({memos.length})
              </h2>
              {!isCreating && !editingMemo && (
                <Button onClick={startCreate}>
                  <Plus className="mr-2 h-4 w-4" />
                  새 메모
                </Button>
              )}
            </div>

            {memos.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    메모가 없습니다. 새 메모를 만들어보세요!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {memos.map((memo) => (
                  <Card key={memo.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">
                            {memo.title}
                          </CardTitle>
                          <CardDescription>
                            {new Date(memo.updatedAt).toLocaleString("ko-KR")}
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => startEdit(memo)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteMemo(memo.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="whitespace-pre-wrap text-sm text-foreground">
                        {memo.content}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

