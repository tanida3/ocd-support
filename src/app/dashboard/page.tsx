"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { format, subDays } from "date-fns";
import { ja } from "date-fns/locale";
import Link from "next/link";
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
import {
  WelcomeIllustration,
  MoodIllustration,
  ErpIllustration,
  ThoughtIllustration,
  CompulsionIllustration,
  BreathingIllustration,
  EmptyStateIllustration,
  DashboardIllustration,
} from "@/components/illustrations";

type MoodLog = {
  anxiety_level: number;
  mood: number;
  created_at: string;
};

type ErpTask = {
  id: string;
  title: string;
  expected_anxiety: number;
  created_at: string;
};

const encouragements = [
  "一歩一歩、前に進んでいます。自分のペースで大丈夫です。",
  "記録をつけること自体が、大切な一歩です。",
  "完璧でなくても大丈夫。今日もよく頑張りました。",
  "不安は一時的なものです。必ず和らいでいきます。",
  "自分自身に優しくすることを忘れないでください。",
  "小さな進歩も、大きな変化につながります。",
  "今この瞬間に集中しましょう。あなたは十分頑張っています。",
];

const featureCards = [
  {
    href: "/dashboard/mood",
    illustration: <MoodIllustration size={64} />,
    label: "気分トラッカー",
    description:
      "日々の気分と不安レベルを記録して、自分の状態の変化を見える化しましょう。",
    color: "from-primary/5 to-primary-lighter/10",
  },
  {
    href: "/dashboard/erp",
    illustration: <ErpIllustration size={64} />,
    label: "ERP トラッカー",
    description:
      "曝露反応妨害法の課題を登録して、不安に少しずつ慣れていく練習をしましょう。",
    color: "from-warning/5 to-warning-light/30",
  },
  {
    href: "/dashboard/thoughts",
    illustration: <ThoughtIllustration size={64} />,
    label: "思考記録",
    description:
      "頭に浮かんだ侵入思考を書き出し、認知の歪みに気づく練習をしましょう。",
    color: "from-danger/5 to-danger-light/30",
  },
  {
    href: "/dashboard/compulsions",
    illustration: <CompulsionIllustration size={64} />,
    label: "強迫行為ログ",
    description:
      "強迫行為の回数を記録して、パターンや頻度の変化を把握しましょう。",
    color: "from-success/5 to-success-light/30",
  },
  {
    href: "/dashboard/breathing",
    illustration: <BreathingIllustration size={64} />,
    label: "呼吸法エクササイズ",
    description:
      "不安を感じた時にすぐ使える呼吸法エクササイズで、リラックスしましょう。",
    color: "from-primary/5 to-primary-lighter/10",
  },
];

const quickActions = [
  {
    href: "/dashboard/mood",
    illustration: <MoodIllustration size={44} />,
    label: "気分を記録",
    description: "今の気分と不安レベルを記録",
  },
  {
    href: "/dashboard/erp",
    illustration: <ErpIllustration size={44} />,
    label: "ERP課題",
    description: "曝露課題を管理・記録",
  },
  {
    href: "/dashboard/thoughts",
    illustration: <ThoughtIllustration size={44} />,
    label: "思考記録",
    description: "侵入思考を記録して整理",
  },
  {
    href: "/dashboard/compulsions",
    illustration: <CompulsionIllustration size={44} />,
    label: "強迫行為ログ",
    description: "強迫行為の頻度を記録",
  },
  {
    href: "/dashboard/breathing",
    illustration: <BreathingIllustration size={44} />,
    label: "呼吸法",
    description: "リラックスする呼吸法を練習",
  },
];

export default function DashboardPage() {
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  const [erpTasks, setErpTasks] = useState<ErpTask[]>([]);
  const [todayMood, setTodayMood] = useState<MoodLog | null>(null);
  const [isNewUser, setIsNewUser] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [encouragement] = useState(
    encouragements[Math.floor(Math.random() * encouragements.length)]
  );
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: moods } = await supabase
      .from("mood_logs")
      .select("anxiety_level, mood, created_at")
      .eq("user_id", user.id)
      .gte("created_at", subDays(new Date(), 7).toISOString())
      .order("created_at", { ascending: true });

    if (moods) {
      setMoodLogs(moods as MoodLog[]);
      const today = format(new Date(), "yyyy-MM-dd");
      const todayLogs = moods.filter((m) => m.created_at.startsWith(today));
      if (todayLogs.length > 0) {
        setTodayMood(todayLogs[todayLogs.length - 1]);
      }
    }

    const { data: tasks } = await supabase
      .from("erp_tasks")
      .select("id, title, expected_anxiety, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5);

    if (tasks) setErpTasks(tasks as ErpTask[]);

    if ((!moods || moods.length === 0) && (!tasks || tasks.length === 0)) {
      setIsNewUser(true);
    }
    setDataLoaded(true);
  }, [supabase]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const chartData = moodLogs.map((log) => ({
    date: format(new Date(log.created_at), "M/d", { locale: ja }),
    不安度: log.anxiety_level,
  }));

  const moodLabels = ["", "とても悪い", "悪い", "普通", "良い", "とても良い"];

  if (!dataLoaded) return null;

  // --- 新規ユーザー: オンボーディング ---
  if (isNewUser) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {/* ウェルカムヘッダー */}
        <div className="text-center animate-fade-in-up">
          <div className="flex justify-center mb-4">
            <WelcomeIllustration size={140} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            はじめましょう！
          </h1>
          <p className="text-foreground-soft leading-relaxed max-w-lg mx-auto">
            OCD Supportへようこそ。あなたのペースで、一歩ずつ取り組みましょう。
            <br />
            以下の機能を使って、日々の状態を記録・管理できます。
          </p>
        </div>

        {/* 機能紹介カード */}
        <div className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className={`bg-gradient-to-br ${card.color} border border-border-light rounded-2xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {card.illustration}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 tracking-tight">
                    {card.label}
                  </h3>
                  <p className="text-sm text-foreground-soft leading-relaxed">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-3 group-hover:gap-2 transition-all duration-200">
                    はじめる
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 安心メッセージ */}
        <div className="relative overflow-hidden bg-gradient-to-r from-primary/5 via-primary/8 to-primary-lighter/10 border border-primary/15 rounded-2xl p-6 animate-fade-in-up stagger-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="flex-shrink-0 mt-0.5">
              <DashboardIllustration size={40} />
            </div>
            <div>
              <p className="text-primary font-medium leading-relaxed">
                {encouragement}
              </p>
              <p className="text-sm text-primary/60 mt-1">
                まずは気軽に、どれか一つ試してみてください。
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- 既存ユーザー: 通常ダッシュボード ---
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold tracking-tight animate-fade-in-up">
        ダッシュボード
      </h1>

      {/* 励ましメッセージ */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary/5 via-primary/8 to-primary-lighter/10 border border-primary/15 rounded-2xl p-6 animate-fade-in-up stagger-1">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="relative flex items-start gap-4">
          <div className="flex-shrink-0 mt-0.5">
            <DashboardIllustration size={40} />
          </div>
          <p className="text-primary font-medium leading-relaxed">
            {encouragement}
          </p>
        </div>
      </div>

      {/* 今日のサマリー */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-sm transition-all duration-300 animate-fade-in-up stagger-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-danger/10 flex items-center justify-center">
              <MoodIllustration size={22} />
            </div>
            <h3 className="text-sm font-medium text-muted">
              今日の不安レベル
            </h3>
          </div>
          <p className="text-3xl font-bold tracking-tight">
            {todayMood ? `${todayMood.anxiety_level}` : "-"}
            <span className="text-base font-normal text-muted ml-1">/10</span>
          </p>
        </div>
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-sm transition-all duration-300 animate-fade-in-up stagger-2">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <MoodIllustration size={22} />
            </div>
            <h3 className="text-sm font-medium text-muted">今日の気分</h3>
          </div>
          <p className="text-3xl font-bold tracking-tight">
            {todayMood ? moodLabels[todayMood.mood] : "-"}
          </p>
        </div>
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-sm transition-all duration-300 animate-fade-in-up stagger-3">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <ErpIllustration size={22} />
            </div>
            <h3 className="text-sm font-medium text-muted">ERP課題数</h3>
          </div>
          <p className="text-3xl font-bold tracking-tight">{erpTasks.length}</p>
        </div>
      </div>

      {/* 不安度推移グラフ */}
      {chartData.length > 0 && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-4">
          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            不安レベルの推移（過去7日間）
          </h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ebe5dd" />
                <XAxis
                  dataKey="date"
                  fontSize={12}
                  tick={{ fill: "#9b9389" }}
                />
                <YAxis
                  domain={[0, 10]}
                  fontSize={12}
                  tick={{ fill: "#9b9389" }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="不安度"
                  stroke="#c27070"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "#c27070",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* クイックアクション */}
      <div>
        <h2 className="text-lg font-semibold mb-4 tracking-tight animate-fade-in-up stagger-4">
          機能一覧
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`bg-card border border-border-light rounded-2xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {item.illustration}
                </div>
                <div>
                  <span className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 最近のERP課題 */}
      {erpTasks.length > 0 && (
        <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-5">
          <h2 className="text-lg font-semibold mb-4 tracking-tight">
            最近のERP課題
          </h2>
          <div className="space-y-2">
            {erpTasks.map((task) => (
              <Link
                key={task.id}
                href={`/dashboard/erp/${task.id}`}
                className="flex items-center justify-between p-4 bg-background-secondary/50 rounded-xl hover:bg-background-secondary transition-all duration-200 group"
              >
                <span className="font-medium text-sm group-hover:text-primary transition-colors">
                  {task.title}
                </span>
                <span className="text-sm text-muted">
                  予想不安度:{" "}
                  <strong className="text-foreground">
                    {task.expected_anxiety}
                  </strong>
                  /100
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 気分を記録していない場合 */}
      {!todayMood && (
        <div className="bg-card border border-border-light rounded-2xl p-10 text-center animate-fade-in-up">
          <div className="flex justify-center mb-4">
            <EmptyStateIllustration size={80} />
          </div>
          <p className="text-foreground font-medium mb-1">
            今日はまだ気分を記録していません
          </p>
          <p className="text-sm text-muted mb-5">
            今の気持ちを記録してみましょう
          </p>
          <Link
            href="/dashboard/mood"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300"
          >
            今の気分を記録する
          </Link>
        </div>
      )}
    </div>
  );
}
