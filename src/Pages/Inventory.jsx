export default function Inventory() {
  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Inventory Management</h1>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
        ⚠️ Paneer stock will finish in 2 days  
        <p className="text-sm text-gray-600">
          AI suggests reordering 5kg tomorrow
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {["Paneer", "Vegetables", "Oil"].map(item => (
          <div key={item} className="bg-white p-5 rounded-xl shadow">
            <h3 className="font-semibold">{item}</h3>
            <p className="text-sm text-gray-500">Stock level monitored by AI</p>
          </div>
        ))}
      </div>
    </main>
  );
}
