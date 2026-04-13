"use client";

import { useState, useEffect } from "react";
import { freighterApi } from "@stellar/freighter-api";

interface WalletInfo {
  publicKey: string;
  isConnected: boolean;
}

export default function WalletConnection() {
  const [walletInfo, setWalletInfo] = useState<WalletInfo>({
    publicKey: "",
    isConnected: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const isFreighterConnected = await freighterApi.isConnected();
      if (isFreighterConnected) {
        const publicKey = await freighterApi.getPublicKey();
        setWalletInfo({
          publicKey,
          isConnected: true,
        });
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error);
    }
  };

  const connectWallet = async () => {
    setIsLoading(true);
    try {
      await freighterApi.connect();
      const publicKey = await freighterApi.getPublicKey();
      setWalletInfo({
        publicKey,
        isConnected: true,
      });
    } catch (error) {
      console.error("Error connecting wallet:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setWalletInfo({
      publicKey: "",
      isConnected: false,
    });
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  if (walletInfo.isConnected) {
    return (
      <div className="flex items-center space-x-4">
        <div className="text-sm">
          <span className="text-gray-500">Connected: </span>
          <span className="font-mono font-semibold">
            {formatAddress(walletInfo.publicKey)}
          </span>
        </div>
        <button
          onClick={disconnectWallet}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      disabled={isLoading}
      className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}
