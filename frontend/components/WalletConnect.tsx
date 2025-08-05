import React, { useState } from "react";

const WalletConnect: React.FC<{ onConnect: (acc: string) => void }> = ({ onConnect }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connectWallet = async () => {
    setLoading(true);
    setError(null);
    try {
      if ((window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({ method: "eth_requestAccounts" });
        onConnect(accounts[0]);
      } else {
        setError("Install MetaMask!");
      }
    } catch (e) {
      setError("Connection failed");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center mt-40 animate-fade-in">
      <button
        className="bg-gradient-to-r from-blue-500 via-teal-400 to-green-400 hover:scale-110 transition-transform px-8 py-3 rounded-lg font-bold text-white shadow-lg"
        onClick={connectWallet}
        disabled={loading}
      >
        {loading ? "Connecting..." : "Connect Wallet"}
      </button>
      {error && <div className="text-red-500 mt-4 animate-pulse">{error}</div>}
    </div>
  );
};

export default WalletConnect;
