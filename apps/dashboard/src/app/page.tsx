import WalletConnection from "@/components/WalletConnection";
import LiveStreamCard from "@/components/LiveStreamCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">PulsarStream</h1>
              <span className="ml-3 text-sm text-gray-500">Real-time streaming payments</span>
            </div>
            <WalletConnection />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Stream Card */}
          <div className="lg:col-span-1">
            <LiveStreamCard />
          </div>

          {/* Additional Dashboard Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Stream History</h2>
              <div className="text-gray-500 text-center py-8">
                <p>No stream history available yet</p>
                <p className="text-sm mt-2">Connect your wallet and start streaming to see activity</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Network Stats</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-500">Active Streams</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">0 XLM</div>
                  <div className="text-sm text-gray-500">Total Volume</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-500">Participants</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">Stellar</div>
                  <div className="text-sm text-gray-500">Network</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
