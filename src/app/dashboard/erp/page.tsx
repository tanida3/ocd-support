"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import Link from "next/link";
import { useToast } from "@/hooks/useToast";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErpIllustration } from "@/components/illustrations";

type ErpTask = {
  id: string;
  title: string;
  description: string;
  expected_anxiety: number;
  created_at: string;
};

export default function ErpPage() {
  const [tasks, setTasks] = useState<ErpTask[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expectedAnxiety, setExpectedAnxiety] = useState(50);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const { showToast } = useToast();

  const fetchTasks = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("erp_tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (data) setTasks(data as ErpTask[]);
  }, [supabase]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("erp_tasks").insert({
      user_id: user.id,
      title,
      description,
      expected_anxiety: expectedAnxiety,
    });

    setTitle("");
    setDescription("");
    setExpectedAnxiety(50);
    setShowForm(false);
    await fetchTasks();
    setLoading(false);
    showToast("課題を追加しました！");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("この課題を削除しますか？")) return;
    await supabase.from("erp_tasks").delete().eq("id", id);
    await fetchTasks();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="animate-fade-in-up">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">ERP トラッカー</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
          >
            {showForm ? "キャンセル" : "新しい課題を追加"}
          </button>
        </div>
        <p className="text-foreground-soft text-sm mt-2 leading-relaxed">
          曝露反応妨害法(ERP)の課題を登録し、実施記録をつけることで不安度の変化を追跡できます。
        </p>
      </div>

      {/* 新規課題フォーム */}
      {showForm && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-scale-in">
          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            新しい曝露課題
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground-soft tracking-wide">
                課題タイトル
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
                placeholder="例: エレベーターに乗る"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground-soft tracking-wide">
                説明
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200 resize-none"
                rows={3}
                placeholder="具体的な状況や手順..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
                予想不安度 (SUDs): {expectedAnxiety} / 100
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={expectedAnxiety}
                onChange={(e) => setExpectedAnxiety(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted mt-1">
                <span>不安なし (0)</span>
                <span>最大の不安 (100)</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:shadow-primary/15 transition-all duration-300 disabled:opacity-60 active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  追加中...
                </span>
              ) : (
                "課題を追加"
              )}
            </button>
          </form>
        </div>
      )}

      {/* 課題一覧 */}
      {tasks.length === 0 ? (
        <EmptyState
          illustration={<ErpIllustration size={100} />}
          heading="まだ課題が登録されていません"
          description="曝露反応妨害法(ERP)は、不安を感じる状況にあえて向き合い、少しずつ慣れていく治療法です。小さな課題から始めてみましょう。"
          ctaText="最初の課題を追加する"
          onCtaClick={() => setShowForm(true)}
        />
      ) : (
        <div className="grid gap-4">
          {tasks.map((task, i) => (
            <div
              key={task.id}
              className={`bg-card border border-border-light rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}
            >
              <div className="flex">
                <div
                  className="w-1.5 flex-shrink-0"
                  style={{
                    background: `linear-gradient(to bottom, ${
                      task.expected_anxiety > 70
                        ? "#c27070"
                        : task.expected_anxiety > 40
                          ? "#c4a35e"
                          : "#6b9e7a"
                    }, transparent)`,
                  }}
                />
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Link
                        href={`/dashboard/erp/${task.id}`}
                        className="text-lg font-semibold hover:text-primary transition-colors tracking-tight"
                      >
                        {task.title}
                      </Link>
                      {task.description && (
                        <p className="text-sm text-foreground-soft mt-1 leading-relaxed">
                          {task.description}
                        </p>
                      )}
                      <div className="flex gap-4 mt-3 text-sm">
                        <span className="text-muted">
                          予想不安度:{" "}
                          <strong className="text-foreground">
                            {task.expected_anxiety}
                          </strong>
                          /100
                        </span>
                        <span className="text-muted">
                          {format(new Date(task.created_at), "yyyy/M/d", {
                            locale: ja,
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4 flex-shrink-0">
                      <Link
                        href={`/dashboard/erp/${task.id}`}
                        className="px-4 py-1.5 text-sm bg-primary/8 text-primary rounded-xl hover:bg-primary/15 transition-colors font-medium"
                      >
                        記録する
                      </Link>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="px-3 py-1.5 text-sm text-muted hover:text-danger transition-colors rounded-xl hover:bg-danger/5"
                      >
                        削除
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
