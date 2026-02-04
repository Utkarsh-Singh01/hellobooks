export default function Reports() {
  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Reports & Insights</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold">Daily Profit</h3>
          <p className="text-2xl font-bold mt-2">₹12,300</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold">GST Summary</h3>
          <p className="text-sm text-gray-600 mt-2">
            Auto-calculated by AI
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold">Expense Breakdown</h3>
          <p className="text-sm text-gray-600 mt-2">
            Categorized automatically
          </p>
        </div>
      </div>
    </main>
  );
}
