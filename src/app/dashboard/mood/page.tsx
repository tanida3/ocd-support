"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { format, subDays } from "date-fns";
import { ja } from "date-fns/locale";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartTooltip } from "@/components/ui/ChartTooltip";
import { useToast } from "@/hooks/useToast";
import { FeatureInfo } from "@/components/ui/FeatureInfo";
import { MoodIllustration } from "@/components/illustrations";

type MoodLog = {
  id: string;
  anxiety_level: number;
  mood: number;
  note: string | null;
  created_at: string;
};

const moodLabels = ["", "とても悪い", "悪い", "普通", "良い", "とても良い"];
const moodEmojis = ["", "😢", "😟", "😐", "🙂", "😊"];

export default function MoodPage() {
  const [logs, setLogs] = useState<MoodLog[]>([]);
  const [anxietyLevel, setAnxietyLevel] = useState(5);
  const [mood, setMood] = useState(3);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAnxiety, setEditAnxiety] = useState(0);
  const [editMood, setEditMood] = useState(3);
  const [editNote, setEditNote] = useState("");
  const supabase = createClient();
  const { showToast } = useToast();

  const fetchLogs = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("mood_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("created_at", subDays(new Date(), 30).toISOString())
      .order("created_at", { ascending: true });

    if (data) setLogs(data as MoodLog[]);
  }, [supabase]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("mood_logs").insert({
      user_id: user.id,
      anxiety_level: anxietyLevel,
      mood,
      note: note || null,
    });

    setNote("");
    setAnxietyLevel(5);
    setMood(3);
    await fetchLogs();
    setLoading(false);
    showToast("気分を記録しました！");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("この記録を削除しますか？")) return;
    await supabase.from("mood_logs").delete().eq("id", id);
    await fetchLogs();
    showToast("記録を削除しました");
  };

  const startEdit = (log: MoodLog) => {
    setEditingId(log.id);
    setEditAnxiety(log.anxiety_level);
    setEditMood(log.mood);
    setEditNote(log.note || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleEdit = async (id: string) => {
    await supabase
      .from("mood_logs")
      .update({
        anxiety_level: editAnxiety,
        mood: editMood,
        note: editNote || null,
      })
      .eq("id", id);

    setEditingId(null);
    await fetchLogs();
    showToast("記録を更新しました");
  };

  const chartData = logs.map((log) => ({
    date: format(new Date(log.created_at), "M/d", { locale: ja }),
    不安度: log.anxiety_level,
    気分: log.mood,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Title */}
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold tracking-tight">気分・不安トラッカー</h1>
        <FeatureInfo
          icon={<MoodIllustration size={32} />}
          description="気分と不安レベルを定期的に記録することで、自分の状態の波を客観的に把握できます。パターンを知ることが、適切な対処の第一歩です。"
        />
      </div>

      {/* 記録フォーム */}
      <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-1">
        <h2 className="text-lg font-semibold mb-4">今の状態を記録する</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
              不安レベル: {anxietyLevel} / 10
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={anxietyLevel}
              onChange={(e) => setAnxietyLevel(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted mt-1">
              <span>不安なし (0)</span>
              <span>最大の不安 (10)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
              気分: {moodLabels[mood]}
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMood(value)}
                  className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                    mood === value
                      ? "bg-primary/8 border-primary shadow-sm scale-[1.02]"
                      : "bg-white/50 border-border-light hover:border-primary/30 hover:bg-white/70"
                  }`}
                >
                  <span className="text-xl">{moodEmojis[value]}</span>
                  <span className="text-xs">{moodLabels[value]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-1">
              メモ（任意）
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200 resize-none"
              rows={3}
              placeholder="今の気持ちや状況をメモ..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:shadow-primary/15 transition-all duration-300 disabled:opacity-60 active:scale-[0.98]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                記録中...
              </span>
            ) : (
              "記録する"
            )}
          </button>
        </form>
      </div>

      {/* グラフ */}
      {chartData.length > 0 && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-2">
          <h2 className="text-lg font-semibold mb-4">推移グラフ（過去30日間）</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ebe5dd" />
                <XAxis dataKey="date" fontSize={12} tick={{ fill: "#9b9389" }} />
                <YAxis domain={[0, 10]} fontSize={12} tick={{ fill: "#9b9389" }} />
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="不安度"
                  stroke="#c27070"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#c27070", stroke: "#fff", strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="気分"
                  stroke="#5f9681"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#5f9681", stroke: "#fff", strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 過去の記録 */}
      <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-3">
        <h2 className="text-lg font-semibold mb-4">最近の記録</h2>
        {logs.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-muted text-sm">まだ記録がありません。上のフォームから今の気持ちを記録してみましょう。</p>
          </div>
        ) : (
          <div className="space-y-3">
            {[...logs].reverse().slice(0, 10).map((log) => (
              <div key={log.id}>
                {editingId === log.id ? (
                  /* インライン編集フォーム */
                  <div className="p-4 bg-background-secondary/50 rounded-xl space-y-4 border border-primary/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted">
                        {format(new Date(log.created_at), "M月d日 HH:mm", { locale: ja })}
                      </span>
                      <span className="text-xs font-medium text-primary">編集中</span>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground-soft mb-1">
                        不安レベル: {editAnxiety} / 10
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={editAnxiety}
                        onChange={(e) => setEditAnxiety(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground-soft mb-1">
                        気分: {moodLabels[editMood]}
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setEditMood(value)}
                            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                              editMood === value
                                ? "bg-primary/8 border-primary shadow-sm scale-[1.02]"
                                : "bg-white/50 border-border-light hover:border-primary/30 hover:bg-white/70"
                            }`}
                          >
                            <span className="text-lg">{moodEmojis[value]}</span>
                            <span className="text-xs">{moodLabels[value]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground-soft mb-1">
                        メモ（任意）
                      </label>
                      <textarea
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200 resize-none"
                        rows={2}
                        placeholder="メモ..."
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="px-4 py-2 text-sm rounded-xl border border-border-light hover:bg-white/70 transition-all duration-200"
                      >
                        キャンセル
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(log.id)}
                        className="px-4 py-2 text-sm bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        保存
                      </button>
                    </div>
                  </div>
                ) : (
                  /* 通常表示 */
                  <div className="flex items-stretch gap-3 p-3 bg-background-secondary/50 rounded-xl">
                    <div
                      className={`w-1 rounded-full flex-shrink-0 ${
                        log.anxiety_level >= 7
                          ? "bg-danger"
                          : log.anxiety_level >= 4
                          ? "bg-warning"
                          : "bg-success"
                      }`}
                    />
                    <div className="flex items-center justify-between flex-1 min-w-0">
                      <div>
                        <span className="text-sm text-muted">
                          {format(new Date(log.created_at), "M月d日 HH:mm", {
                            locale: ja,
                          })}
                        </span>
                        {log.note && (
                          <p className="text-sm mt-1">{log.note}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm flex-shrink-0">
                        <span>
                          不安: <strong>{log.anxiety_level}</strong>/10
                        </span>
                        <span>
                          気分: <strong>{moodLabels[log.mood]}</strong>
                        </span>
                        <div className="flex items-center gap-1 ml-2">
                          <button
                            onClick={() => startEdit(log)}
                            className="p-1.5 text-muted hover:text-primary rounded-lg hover:bg-primary/10 transition-all duration-200"
                            title="編集"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(log.id)}
                            className="p-1.5 text-muted hover:text-danger rounded-lg hover:bg-danger/10 transition-all duration-200"
                            title="削除"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
