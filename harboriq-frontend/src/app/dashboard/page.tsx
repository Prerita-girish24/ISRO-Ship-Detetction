export default function DashboardPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold">Maritime Intelligence</h1>

        <p className="text-gray-400 mt-3 text-lg">
          Real-time monitoring and satellite-based analytics.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Active Detections</p>

          <h2 className="text-5xl font-bold mt-4">75</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Cargo Throughput</p>

          <h2 className="text-5xl font-bold mt-4">8.96</h2>

          <p className="text-gray-500 mt-2">MMT</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Correlation Score</p>

          <h2 className="text-5xl font-bold mt-4">-0.135</h2>
        </div>
      </div>

      {/* Intelligence Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-6">Recent Intelligence</h3>

          <div className="space-y-5">
            <div className="border border-white/10 rounded-2xl p-4">
              <p className="text-cyan-400 text-sm">January 2025</p>

              <h4 className="text-xl font-semibold mt-2">
                JNPT Detection Spike
              </h4>

              <p className="text-gray-400 mt-2">
                13 vessels detected through Sentinel-2 analysis.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-4">
              <p className="text-purple-400 text-sm">February 2025</p>

              <h4 className="text-xl font-semibold mt-2">
                Cargo Throughput Update
              </h4>

              <p className="text-gray-400 mt-2">
                Maritime throughput recorded at 7.56 MMT.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-6">Quick Access</h3>

          <div className="grid grid-cols-1 gap-4">
            <button className="bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition rounded-2xl p-5 text-left">
              <h4 className="text-xl font-semibold">Detection Analytics</h4>

              <p className="text-gray-400 mt-2">
                Explore vessel detection trends.
              </p>
            </button>

            <button className="bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition rounded-2xl p-5 text-left">
              <h4 className="text-xl font-semibold">Intelligence Reports</h4>

              <p className="text-gray-400 mt-2">
                Access maritime intelligence summaries.
              </p>
            </button>

            <button className="bg-white/5 border border-white/10 hover:bg-white/10 transition rounded-2xl p-5 text-left">
              <h4 className="text-xl font-semibold">HarborIQ Assistant</h4>

              <p className="text-gray-400 mt-2">
                AI-powered maritime insights.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
