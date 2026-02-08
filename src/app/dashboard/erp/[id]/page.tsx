"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import Link from "next/link";
import { useToast } from "@/hooks/useToast";
import { EmptyState } from "@/components/ui/EmptyState";
import { EmptyStateIllustration } from "@/components/illustrations";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { ChartTooltip } from "@/components/ui/ChartTooltip";

type ErpTask = {
  id: string;
  title: string;
  description: string;
  expected_anxiety: number;
  created_at: string;
};

type ErpLog = {
  id: string;
  actual_anxiety: number;
  note: string | null;
  completed_at: string;
};

export default function ErpDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [task, setTask] = useState<ErpTask | null>(null);
  const [logs, setLogs] = useState<ErpLog[]>([]);
  const [actualAnxiety, setActualAnxiety] = useState(50);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const { showToast } = useToast();

  const fetchData = useCallback(async () => {
    const { data: taskData } = await supabase
      .from("erp_tasks")
      .select("*")
      .eq("id", id)
      .single();

    if (!taskData) {
      router.push("/dashboard/erp");
      return;
    }
    setTask(taskData as ErpTask);

    const { data: logsData } = await supabase
      .from("erp_logs")
      .select("*")
      .eq("task_id", id)
      .order("completed_at", { ascending: true });

    if (logsData) setLogs(logsData as ErpLog[]);
  }, [supabase, id, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("erp_logs").insert({
      task_id: id as string,
      user_id: user.id,
      actual_anxiety: actualAnxiety,
      note: note || null,
    });

    setNote("");
    setActualAnxiety(50);
    await fetchData();
    setLoading(false);
    showToast("曝露記録を追加しました！");
  };

  if (!task) return null;

  const chartData = logs.map((log, i) => ({
    回: `${i + 1}回目`,
    実際の不安度: log.actual_anxiety,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* パンくずナビ */}
      <div className="animate-fade-in-up">
        <Link
          href="/dashboard/erp"
          className="group inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors duration-200"
        >
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          課題一覧に戻る
        </Link>
      </div>

      {/* タスクヘッダー */}
      <div className="animate-fade-in-up stagger-1">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${
                task.expected_anxiety > 70
                  ? "#c27070"
                  : task.expected_anxiety > 40
                    ? "#c4a35e"
                    : "#6b9e7a"
              }20, ${
                task.expected_anxiety > 70
                  ? "#c27070"
                  : task.expected_anxiety > 40
                    ? "#c4a35e"
                    : "#6b9e7a"
              }08)`,
            }}
          >
            <span className="text-xl">🎯</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{task.title}</h1>
            {task.description && (
              <p className="text-foreground-soft mt-1 leading-relaxed">
                {task.description}
              </p>
            )}
            <div className="flex items-center gap-4 mt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-sm bg-warning/10 text-warning rounded-lg font-medium">
                予想不安度: {task.expected_anxiety}/100
              </span>
              <span className="text-sm text-muted">
                {format(new Date(task.created_at), "yyyy年M月d日", {
                  locale: ja,
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 実施記録フォーム */}
      <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-2">
        <h2 className="text-lg font-semibold mb-4 tracking-tight">
          曝露を記録する
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
              実際の不安度 (SUDs): {actualAnxiety} / 100
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={actualAnxiety}
              onChange={(e) => setActualAnxiety(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted mt-1">
              <span>不安なし (0)</span>
              <span>最大の不安 (100)</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground-soft tracking-wide">
              メモ（任意）
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200 resize-none"
              rows={3}
              placeholder="曝露中の気持ちや気づき..."
            />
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
                記録中...
              </span>
            ) : (
              "記録する"
            )}
          </button>
        </form>
      </div>

      {/* 不安度推移グラフ */}
      {chartData.length > 0 && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-3">
          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            不安度の推移
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="anxietyGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#5f9681"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="100%"
                      stopColor="#5f9681"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ebe5dd" />
                <XAxis
                  dataKey="回"
                  fontSize={12}
                  tick={{ fill: "#9b9389" }}
                />
                <YAxis
                  domain={[0, 100]}
                  fontSize={12}
                  tick={{ fill: "#9b9389" }}
                />
                <Tooltip content={<ChartTooltip />} />
                <ReferenceLine
                  y={task.expected_anxiety}
                  stroke="#c4a35e"
                  strokeDasharray="5 5"
                  label={{
                    value: "予想",
                    position: "right",
                    fontSize: 12,
                    fill: "#c4a35e",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="実際の不安度"
                  stroke="#5f9681"
                  strokeWidth={2.5}
                  fill="url(#anxietyGradient)"
                  dot={{
                    r: 5,
                    fill: "#5f9681",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 過去の記録 */}
      <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-4">
        <h2 className="text-lg font-semibold mb-4 tracking-tight">
          実施記録（{logs.length}回）
        </h2>
        {logs.length === 0 ? (
          <EmptyState
            illustration={<EmptyStateIllustration size={80} />}
            heading="まだ記録がありません"
            description="曝露を実施したら、実際の不安度を記録しましょう。回数を重ねるごとに不安度が下がっていく変化を確認できます。"
          />
        ) : (
          <div className="space-y-3">
            {[...logs].reverse().map((log, i) => (
              <div
                key={log.id}
                className="flex items-stretch gap-3 p-4 bg-background-secondary/50 rounded-xl hover:bg-background-secondary/80 transition-colors duration-200"
              >
                <div
                  className={`w-1 rounded-full flex-shrink-0 ${
                    log.actual_anxiety > task.expected_anxiety
                      ? "bg-danger"
                      : log.actual_anxiety > task.expected_anxiety * 0.7
                        ? "bg-warning"
                        : "bg-success"
                  }`}
                />
                <div className="flex items-center justify-between flex-1 min-w-0">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold">
                        第{logs.length - i}回
                      </span>
                      <span className="text-sm text-muted">
                        {format(
                          new Date(log.completed_at),
                          "M月d日 HH:mm",
                          { locale: ja }
                        )}
                      </span>
                    </div>
                    {log.note && (
                      <p className="text-sm text-foreground-soft mt-1 leading-relaxed">
                        {log.note}
                      </p>
                    )}
                  </div>
                  <div className="text-sm flex-shrink-0 ml-4">
                    不安度:{" "}
                    <strong
                      className={
                        log.actual_anxiety <= task.expected_anxiety
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {log.actual_anxiety}
                    </strong>
                    /100
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
