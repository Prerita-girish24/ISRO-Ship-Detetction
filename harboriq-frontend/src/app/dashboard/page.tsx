export default function DashboardPage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-5xl font-bold">Welcome Back</h1>

        <p className="text-gray-400 mt-3 text-lg">
          Monitor maritime intelligence and satellite detections.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
          <p className="text-gray-400">Correlation</p>

          <h2 className="text-5xl font-bold mt-4">-0.135</h2>
        </div>
      </div>
    </div>
  );
}
