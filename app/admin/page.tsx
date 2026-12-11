"use client";

import { useEffect, useState } from "react";
import AdminChart from "@/components/AdminChart";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState([]);
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedVersion, setSelectedVersion] =  useState("");
  const [ranking, setRanking] =  useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((data) => {
        setStats(data);

          if (
            data.versions &&
            data.versions.length > 0
          ) {
            setSelectedVersion(
              data.versions[0]
            );
          }
      });
  }, []);

  useEffect(() => {
    if (!selectedVersion) return;

    fetch(
      `/api/admin/ranking?version=${selectedVersion}`
    )
      .then((r) => r.json())
      .then(setRanking);
  }, [selectedVersion]);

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
            {stats.avgDuration.toFixed(2)}ms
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

  <div className="mt-8 bg-white rounded-xl p-6 shadow">

  <div className="flex justify-between items-center mb-4">

    <h2 className="text-xl font-bold">
      人気事務所ランキング
    </h2>

    <select
      className="border rounded px-3 py-2"
      value={selectedVersion}
      onChange={(e) =>
        setSelectedVersion(
          e.target.value
        )
      }
    >
      {stats.versions.map(
        (version: string) => (
          <option
            key={version}
            value={version}
          >
            {version}
          </option>
        )
      )}
    </select>

  </div>

  <div className="space-y-2">

    {ranking.map(
      (item, index) => (
        <div
          key={item.agency}
          className="
            flex
            justify-between
            border-b
            py-2
          "
        >
          <div>
            {index + 1}位
            {" "}
            {item.agency}
          </div>

          <div>
            {item.count}件
          </div>

        </div>
      )
    )}

  </div>

</div>

    </main>
  );
}