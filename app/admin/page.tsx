"use client";

import { useEffect, useState } from "react";
import AdminChart from "@/components/AdminChart";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState([]);
  const [weekOffset, setWeekOffset] = useState(0);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats);
  }, []);

  useEffect(() => {
  fetch(
    `/api/admin/chart?weekOffset=${weekOffset}`
  )
    .then((r) => r.json())
    .then(setChartData);
  }, [weekOffset]);


  if (!stats) {
    return <div>Loading...</div>;
  }


  return (
    <main className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        管理ダッシュボード
      </h1>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="bg-white rounded-xl p-4 shadow">
          <div className="text-sm text-gray-500">
            今日の診断回数
          </div>

          <div className="text-4xl font-bold">
            {stats.todayCount}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <div className="text-sm text-gray-500">
            平均処理時間
          </div>

          <div className="text-4xl font-bold">
            {Math.round(stats.avgDuration)}ms
          </div>
        </div>

      </div>

  <div className="mt-8 bg-white rounded-xl p-6 shadow">

    <div className="flex justify-between items-center mb-4">

      <h2 className="text-xl font-bold">
        診断回数推移
      </h2>

      <div className="flex gap-2">

        <button
          className="px-3 py-1 border rounded"
          onClick={() =>
            setWeekOffset((v) => v + 1)
          }
        >
          ← 前週
        </button>

        <button
          className="px-3 py-1 border rounded"
          onClick={() =>
            setWeekOffset(
              Math.max(0, weekOffset - 1)
            )
          }
        >
          今週へ
        </button>

      </div>

    </div>

    <AdminChart data={chartData} />

  </div>

    </main>
  );
}