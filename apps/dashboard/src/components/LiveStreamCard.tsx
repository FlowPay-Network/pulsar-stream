"use client";

import { useState, useEffect } from "react";

export default function LiveStreamCard() {
  const [balance, setBalance] = useState(0);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamRate] = useState(0.001); // XLM per second

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isStreaming) {
      interval = setInterval(() => {
        setBalance((prev) => prev + streamRate);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isStreaming, streamRate]);

  const toggleStream = () => {
    setIsStreaming(!isStreaming);
  };

  const formatBalance = (value: number) => {
    return value.toFixed(6);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Live Stream</h2>
        <div className={`w-3 h-3 rounded-full ${isStreaming ? "bg-green-500 animate-pulse" : "bg-gray-400"}`} />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500 mb-1">Current Balance</p>
          <div className="text-3xl font-bold text-gray-900 font-mono">
            {formatBalance(balance)} XLM
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Stream Rate</p>
            <p className="font-semibold">{formatBalance(streamRate)} XLM/s</p>
          </div>
          <div>
            <p className="text-gray-500">Status</p>
            <p className={`font-semibold ${isStreaming ? "text-green-600" : "text-gray-600"}`}>
              {isStreaming ? "Active" : "Paused"}
            </p>
          </div>
        </div>

        <button
          onClick={toggleStream}
          className={`w-full py-3 px-4 rounded-md font-medium text-white transition-colors ${
            isStreaming
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {isStreaming ? "Stop Stream" : "Start Stream"}
        </button>
      </div>
    </div>
  );
}
