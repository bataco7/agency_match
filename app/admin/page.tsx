"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats);
  }, []);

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

    </main>
  );
}