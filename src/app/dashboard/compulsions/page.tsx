"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { format, subDays } from "date-fns";
import { ja } from "date-fns/locale";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartTooltip } from "@/components/ui/ChartTooltip";
import { useToast } from "@/hooks/useToast";
import { EmptyState } from "@/components/ui/EmptyState";
import { FeatureInfo } from "@/components/ui/FeatureInfo";
import { CompulsionIllustration } from "@/components/illustrations";

type CompulsionType = {
  id: string;
  name: string;
  created_at: string;
};

type CompulsionLog = {
  id: string;
  type_id: string;
  count: number;
  date: string;
};

export default function CompulsionsPage() {
  const [types, setTypes] = useState<CompulsionType[]>([]);
  const [logs, setLogs] = useState<CompulsionLog[]>([]);
  const [newTypeName, setNewTypeName] = useState("");
  const [showTypeForm, setShowTypeForm] = useState(false);
  const supabase = createClient();
  const { showToast } = useToast();

  const fetchData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: typesData } = await supabase
      .from("compulsion_types")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });

    if (typesData) setTypes(typesData as CompulsionType[]);

    const { data: logsData } = await supabase
      .from("compulsion_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("date", format(subDays(new Date(), 7), "yyyy-MM-dd"))
      .order("date", { ascending: true });

    if (logsData) setLogs(logsData as CompulsionLog[]);
  }, [supabase]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addType = async (e: React.FormEvent) => {
    e.preventDefault();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user || !newTypeName.trim()) return;

    await supabase.from("compulsion_types").insert({
      user_id: user.id,
      name: newTypeName.trim(),
    });

    setNewTypeName("");
    setShowTypeForm(false);
    await fetchData();
    showToast("種類を追加しました！");
  };

  const deleteType = async (id: string) => {
    if (!confirm("この種類を削除しますか？関連する記録も削除されます。")) return;
    await supabase.from("compulsion_types").delete().eq("id", id);
    await fetchData();
  };

  const incrementCount = async (typeId: string) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const today = format(new Date(), "yyyy-MM-dd");
    const existing = logs.find(
      (l) => l.type_id === typeId && l.date === today
    );

    if (existing) {
      await supabase
        .from("compulsion_logs")
        .update({ count: existing.count + 1 })
        .eq("id", existing.id);
    } else {
      await supabase.from("compulsion_logs").insert({
        type_id: typeId,
        user_id: user.id,
        count: 1,
        date: today,
      });
    }

    await fetchData();
    showToast("カウントを更新しました");
  };

  const decrementCount = async (typeId: string) => {
    const today = format(new Date(), "yyyy-MM-dd");
    const existing = logs.find(
      (l) => l.type_id === typeId && l.date === today
    );

    if (existing && existing.count > 0) {
      await supabase
        .from("compulsion_logs")
        .update({ count: existing.count - 1 })
        .eq("id", existing.id);
      await fetchData();
      showToast("カウントを更新しました");
    }
  };

  const getTodayCount = (typeId: string) => {
    const today = format(new Date(), "yyyy-MM-dd");
    const log = logs.find((l) => l.type_id === typeId && l.date === today);
    return log?.count || 0;
  };

  const chartData = (() => {
    const days: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const date = format(subDays(new Date(), i), "yyyy-MM-dd");
      days[date] = 0;
    }
    logs.forEach((log) => {
      if (days[log.date] !== undefined) {
        days[log.date] += log.count;
      }
    });
    return Object.entries(days).map(([date, total]) => ({
      date: format(new Date(date), "M/d", { locale: ja }),
      合計回数: total,
    }));
  })();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="animate-fade-in-up">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">強迫行為ログ</h1>
          <button
            onClick={() => setShowTypeForm(!showTypeForm)}
            className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
          >
            {showTypeForm ? "キャンセル" : "種類を追加"}
          </button>
        </div>
        <FeatureInfo
          icon={<CompulsionIllustration size={32} />}
          description="強迫行為の発生回数を記録し、頻度の変化を追跡しましょう。パターンを把握することで、対処法を見つけやすくなります。"
          tip="回数が減っていく変化を可視化できます"
        />
      </div>

      {/* 種類追加フォーム */}
      {showTypeForm && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-scale-in">
          <form onSubmit={addType} className="flex gap-3">
            <input
              type="text"
              value={newTypeName}
              onChange={(e) => setNewTypeName(e.target.value)}
              className="flex-1 px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
              placeholder="例: 手洗い、確認行為、整理整頓..."
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
            >
              追加
            </button>
          </form>
        </div>
      )}

      {/* カウンター */}
      {types.length === 0 ? (
        <EmptyState
          illustration={<CompulsionIllustration size={100} />}
          heading="まだ強迫行為の種類が登録されていません"
          description="よくある強迫行為の種類を登録して、日々の回数を記録しましょう。パターンを把握することが改善への第一歩です。"
          ctaText="最初の種類を追加する"
          onCtaClick={() => setShowTypeForm(true)}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {types.map((type, i) => {
            const count = getTodayCount(type.id);
            return (
              <div
                key={type.id}
                className={`bg-card border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-sm transition-all duration-200 animate-fade-in-up stagger-${i + 1}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm">📋</span>
                    </div>
                    <h3 className="font-semibold">{type.name}</h3>
                  </div>
                  <button
                    onClick={() => deleteType(type.id)}
                    className="text-xs text-muted hover:text-danger transition-colors"
                  >
                    削除
                  </button>
                </div>
                <div className="flex items-center justify-center gap-6 py-2">
                  <button
                    onClick={() => decrementCount(type.id)}
                    className="w-12 h-12 rounded-full bg-background-secondary hover:bg-border-light text-xl font-bold transition-all duration-200 active:scale-90 flex items-center justify-center shadow-xs"
                  >
                    -
                  </button>
                  <div className="text-center">
                    <span className="text-4xl font-bold tracking-tight text-foreground">
                      {count}
                    </span>
                    <p className="text-[11px] text-muted mt-1 tracking-wide">
                      今日の回数
                    </p>
                  </div>
                  <button
                    onClick={() => incrementCount(type.id)}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white text-xl font-bold transition-all duration-200 active:scale-90 flex items-center justify-center shadow-sm hover:shadow-md"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 週間グラフ */}
      {types.length > 0 && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-3">
          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            過去7日間の強迫行為の推移
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <defs>
                  <linearGradient
                    id="barGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#5f9681"
                      stopOpacity={0.9}
                    />
                    <stop
                      offset="100%"
                      stopColor="#5f9681"
                      stopOpacity={0.4}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ebe5dd" />
                <XAxis
                  dataKey="date"
                  fontSize={12}
                  tick={{ fill: "#9b9389" }}
                />
                <YAxis
                  fontSize={12}
                  allowDecimals={false}
                  tick={{ fill: "#9b9389" }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="合計回数"
                  fill="url(#barGradient)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
