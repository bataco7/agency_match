"use client";

import { useAnswersStore } from "@/app/store/answers";
import Link from "next/link";
import { useEffect } from "react";
import type { Answers } from "@/app/store/answers";

export default function Part2() {
  const { answers, setAnswer, loadFromStorage } = useAnswersStore();

  useEffect(() => {
    loadFromStorage();
  }, []);

  const part2Questions: (keyof Answers)[] = ["Q8", "Q9", "Q10", "Q11", "Q12"];

  const answeredCount = part2Questions.filter(
    (q) => answers[q] !== null
  ).length;

  const totalQuestions = 35;
  const totalAnswered = (Object.keys(answers) as (keyof Answers)[])
  .filter((k) => answers[k] !== null).length;


  const handleSelect = (qid: keyof Answers, value: Answers[keyof Answers]) => {
    setAnswer(qid, value);
  };


  const handleOutput = async () => {
    await fetch("/api/dev/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    });

    window.open("/dev", "_blank");
  };

  useEffect(() => {
    document.getElementById("page-body")?.classList.add("green-theme");

    return () => {
      document.getElementById("page-body")?.classList.remove("green-theme");
    };
  }, []);

  return (
    <main className="min-h-screen px-6 py-10">
      {/* 進捗バー */}
      <div className="max-w-xl mx-auto mb-6">
        <div className="text-sm text-gray-700 mb-1 text-outline">
          全体進捗：{totalAnswered} / {totalQuestions}
        </div>

        <div className="w-full bg-gray-300 h-3 rounded-full">
          <div
            className="bg-blue-500 h-3 rounded-full transition-all"
            style={{ width: `${(totalAnswered / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Output ボタン 
      <div className="max-w-xl mx-auto mb-6 text-right">
        <button
          onClick={handleOutput}
          className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
        >
          Output（開発用）
        </button>
      </div>
      */}

      <h1 className="text-2xl font-bold text-center mb-6 leading-relaxed text-outline">
        アイドルになったらどんな活動をがんばりたいか教えてください
      </h1>

      <div className="space-y-10 max-w-xl mx-auto">
        <QuestionBlock
          title="Q8. 歌番組やCM、バラエティにたくさん出たい"
          leftLabel="そう思わない"
          rightLabel="とてもそう思う"
          selected={answers.Q8}
          onSelect={(v) => handleSelect("Q8", v)}
        />

        <QuestionBlock
          title="Q9. とにかくたくさんライブをやりたい"
          leftLabel="そう思わない"
          rightLabel="とてもそう思う"
          selected={answers.Q9}
          onSelect={(v) => handleSelect("Q9", v)}
        />

        <QuestionBlock
          title="Q10. ファンとたくさん交流したい"
          leftLabel="そう思わない"
          rightLabel="とてもそう思う"
          selected={answers.Q10}
          onSelect={(v) => handleSelect("Q10", v)}
        />

        <QuestionBlock
          title="Q11. SNSやTikTokでバズりたい"
          leftLabel="そう思わない"
          rightLabel="とてもそう思う"
          selected={answers.Q11}
          onSelect={(v) => handleSelect("Q11", v)}
        />

        <QuestionBlock
          title="Q12. 日本だけでなく海外にも進出していきたい"
          leftLabel="そう思わない"
          rightLabel="とてもそう思う"
          selected={answers.Q12}
          onSelect={(v) => handleSelect("Q12", v)}
        />
      </div>

      {/* 下部ボタン（戻る＋次へ） */}
      <div className="max-w-xl mx-auto mt-12 flex justify-between">
        <Link
          href="/questions/part1"
          className="px-6 py-3 bg-gray-300 rounded-full shadow hover:bg-gray-400 transition"
        >
          戻る
        </Link>

        {answeredCount === part2Questions.length ? (
          <Link
            href="/questions/part3"
            className="px-6 py-3 bg-blue-500 text-white rounded-full shadow hover:bg-blue-600 transition"
          >
            次へ進む
          </Link>
        ) : (
          <p className="text-gray-500 text-outline font-semibold">すべての質問に回答してください</p>
        )}
      </div>
    </main>
  );
}

function QuestionBlock({
  title,
  leftLabel,
  rightLabel,
  selected,
  onSelect,
}: {
  title: string;
  leftLabel: string;
  rightLabel: string;
  selected: number | null;
  onSelect: (value: number) => void;
}) {
  const options = [1, 2, 3, 4, 5];

  return (
    <div>
      <h2 className="font-semibold mb-3 text-gray-800 text-outline">{title}</h2>

      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-800 text-sm w-20 text-outline">{leftLabel}</span>

        <div className="flex space-x-3">
          {options.map((value) => (
            <button
              key={value}
              onClick={() => onSelect(value)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center ${
                selected === value
                  ? "bg-blue-500 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {/* 数字を表示しない */}
            </button>
          ))}
        </div>

        <span className="font-semibold text-gray-800 text-sm w-20 text-outline text-right">
          {rightLabel}
        </span>
      </div>
    </div>
  );
}
