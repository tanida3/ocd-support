"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { useToast } from "@/hooks/useToast";
import { EmptyState } from "@/components/ui/EmptyState";
import { FeatureInfo } from "@/components/ui/FeatureInfo";
import { ThoughtIllustration } from "@/components/illustrations";

type ThoughtRecord = {
  id: string;
  intrusive_thought: string;
  emotion: string;
  anxiety_level: number;
  cognitive_distortion: string[];
  rational_response: string;
  created_at: string;
};

const cognitiveDistortions = [
  { id: "catastrophizing", label: "破局的思考", desc: "最悪の事態を想定する" },
  { id: "black_white", label: "白黒思考", desc: "全か無かで考える" },
  { id: "mind_reading", label: "読心術", desc: "他人の考えを決めつける" },
  { id: "fortune_telling", label: "先読み", desc: "悪い結果を予測する" },
  { id: "overgeneralization", label: "過度の一般化", desc: "一つの出来事から全体を判断する" },
  { id: "should", label: "すべき思考", desc: "「～すべき」と考える" },
  { id: "labeling", label: "レッテル貼り", desc: "自分や他人にレッテルを貼る" },
  { id: "magnification", label: "拡大解釈", desc: "否定的な面を大きく捉える" },
  { id: "emotional_reasoning", label: "感情的推論", desc: "感情を事実と混同する" },
  { id: "personalization", label: "個人化", desc: "自分のせいだと考える" },
];

const emotions = [
  "不安", "恐怖", "罪悪感", "嫌悪", "怒り", "悲しみ", "恥", "焦り",
];

const emotionEmojis: Record<string, string> = {
  "不安": "😰",
  "恐怖": "😨",
  "罪悪感": "😔",
  "嫌悪": "😖",
  "怒り": "😤",
  "悲しみ": "😢",
  "恥": "😳",
  "焦り": "💦",
};

export default function ThoughtsPage() {
  const [records, setRecords] = useState<ThoughtRecord[]>([]);
  const [intrusiveThought, setIntrusiveThought] = useState("");
  const [emotion, setEmotion] = useState("");
  const [anxietyLevel, setAnxietyLevel] = useState(5);
  const [selectedDistortions, setSelectedDistortions] = useState<string[]>([]);
  const [rationalResponse, setRationalResponse] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const { showToast } = useToast();

  const fetchRecords = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("thought_records")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (data) setRecords(data as ThoughtRecord[]);
  }, [supabase]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const toggleDistortion = (id: string) => {
    setSelectedDistortions((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("thought_records").insert({
      user_id: user.id,
      intrusive_thought: intrusiveThought,
      emotion,
      anxiety_level: anxietyLevel,
      cognitive_distortion: selectedDistortions,
      rational_response: rationalResponse,
    });

    setIntrusiveThought("");
    setEmotion("");
    setAnxietyLevel(5);
    setSelectedDistortions([]);
    setRationalResponse("");
    setShowForm(false);
    await fetchRecords();
    setLoading(false);
    showToast("思考記録を追加しました！");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("この記録を削除しますか？")) return;
    await supabase.from("thought_records").delete().eq("id", id);
    await fetchRecords();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="animate-fade-in-up">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight animate-fade-in-up">
            思考記録
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
          >
            {showForm ? "キャンセル" : "新しい記録を追加"}
          </button>
        </div>
        <FeatureInfo
          icon={<ThoughtIllustration size={32} />}
          description="認知行動療法(CBT)の手法です。侵入思考を記録し、認知の歪みを認識して合理的な反論を練習することで、思考パターンを客観的に見る力が育ちます。"
        />
      </div>

      {/* 記録フォーム */}
      {showForm && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-scale-in">
          <h2 className="text-lg font-semibold mb-4">思考を記録する</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 侵入思考 */}
            <div>
              <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-1">
                侵入思考
              </label>
              <textarea
                value={intrusiveThought}
                onChange={(e) => setIntrusiveThought(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none transition-all duration-200 resize-none"
                rows={3}
                placeholder="頭に浮かんだ思考を書きましょう..."
                required
              />
            </div>

            {/* 感情セレクター */}
            <div>
              <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
                感情
              </label>
              <div className="flex flex-wrap gap-2">
                {emotions.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmotion(em)}
                    className={`px-3 py-1.5 text-sm rounded-full border transition-all duration-200 ${
                      emotion === em
                        ? "bg-primary text-white border-primary"
                        : "border-border-light hover:bg-white/70"
                    }`}
                  >
                    {emotionEmojis[em]} {em}
                  </button>
                ))}
              </div>
            </div>

            {/* 不安レベル */}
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
            </div>

            {/* 認知の歪み */}
            <div>
              <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-2">
                認知の歪み（当てはまるものを選択）
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {cognitiveDistortions.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDistortion(d.id)}
                    className={`relative text-left p-3 rounded-lg border-2 text-sm transition-all duration-200 ${
                      selectedDistortions.includes(d.id)
                        ? "bg-primary/5 border-primary/40 shadow-xs"
                        : "border-border-light hover:border-primary/20 hover:bg-white/50"
                    }`}
                  >
                    {selectedDistortions.includes(d.id) && (
                      <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                    )}
                    <span className="font-medium">{d.label}</span>
                    <span className="text-muted ml-1">- {d.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 合理的な反論 */}
            <div>
              <label className="block text-sm font-medium text-foreground-soft tracking-wide mb-1">
                合理的な反論
              </label>
              <textarea
                value={rationalResponse}
                onChange={(e) => setRationalResponse(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none transition-all duration-200 resize-none"
                rows={3}
                placeholder="この思考に対する合理的な見方は？"
                required
              />
            </div>

            {/* 送信ボタン */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="w-4 h-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  記録中...
                </>
              ) : (
                "記録する"
              )}
            </button>
          </form>
        </div>
      )}

      {/* 過去の記録 */}
      {records.length === 0 ? (
        <EmptyState
          illustration={<ThoughtIllustration size={100} />}
          heading="まだ記録がありません"
          description="侵入思考を書き出して、認知の歪みを見つける練習をしましょう。思考を客観的に見ることで、不安に振り回されにくくなります。"
          ctaText="最初の思考を記録する"
          onCtaClick={() => setShowForm(true)}
        />
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <div
              key={record.id}
              className="bg-card border border-border-light rounded-2xl overflow-hidden shadow-xs"
            >
              {/* Card Header */}
              <div className="px-6 py-4 bg-background-secondary/30 border-b border-border-light flex items-center justify-between">
                <span className="text-sm text-muted">
                  {format(new Date(record.created_at), "yyyy年M月d日 HH:mm", {
                    locale: ja,
                  })}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-sm">
                    不安: <strong>{record.anxiety_level}</strong>/10
                  </span>
                  <button
                    onClick={() => handleDelete(record.id)}
                    className="text-sm text-danger hover:underline"
                  >
                    削除
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-medium text-muted uppercase">
                    侵入思考
                  </span>
                  <p className="text-sm mt-1">{record.intrusive_thought}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 text-xs bg-warning/10 text-warning rounded-full">
                    {emotionEmojis[record.emotion] || ""} {record.emotion}
                  </span>
                  {record.cognitive_distortion.map((d) => {
                    const distortion = cognitiveDistortions.find(
                      (cd) => cd.id === d
                    );
                    return (
                      <span
                        key={d}
                        className="px-2 py-0.5 text-xs bg-danger/10 text-danger rounded-full"
                      >
                        {distortion?.label || d}
                      </span>
                    );
                  })}
                </div>

                <div>
                  <span className="text-xs font-medium text-muted uppercase">
                    合理的な反論
                  </span>
                  <div className="bg-primary/5 rounded-xl p-3 mt-1">
                    <p className="text-sm text-primary-dark">
                      {record.rational_response}
                    </p>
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
