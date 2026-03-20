"use client";

type AIData = {
  risk: number;
  severity: number;
  final_score: number;
  status: string;
};

export default function DiseaseDetection({ aiData }: { aiData: AIData }) {
  return (
    <div className="w-full h-full flex flex-col gap-6">
      
      <h1 className="text-2xl font-bold text-green-500">
        🌱 Disease Detection AI
      </h1>

      {/* VIDEO */}
      <div className="rounded-2xl overflow-hidden border border-green-500">
        <img
          src="http://127.0.0.1:5000/video-feed"
          className="w-full h-[400px] object-cover"
        />
      </div>

      {/* DATA */}
      <div className="grid grid-cols-3 gap-4">

        <div className="bg-black text-white p-4 rounded-xl border border-green-500">
          <h2 className="text-sm text-gray-400">Risk</h2>
          <p className="text-2xl font-bold">{aiData.risk.toFixed(1)}%</p>
        </div>

        <div className="bg-black text-white p-4 rounded-xl border border-yellow-500">
          <h2 className="text-sm text-gray-400">Severity</h2>
          <p className="text-2xl font-bold">{aiData.severity.toFixed(1)}%</p>
        </div>

        <div className="bg-black text-white p-4 rounded-xl border border-red-500">
          <h2 className="text-sm text-gray-400">Status</h2>
          <p className="text-2xl font-bold">{aiData.status}</p>
        </div>

      </div>
    </div>
  );
}