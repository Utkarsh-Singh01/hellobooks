export default function Sidebar({ page, setPage }) {
  const item = (id, label) => (
    <button
      onClick={() => setPage(id)}
      className={`w-full text-left px-4 py-3 rounded-lg font-medium
        ${page === id
          ? "bg-blue-600 text-white"
          : "hover:bg-blue-50 text-gray-700"}`}
    >
      {label}
    </button>
  );

  return (
    <aside className="w-64 bg-white shadow-lg hidden md:block">
      <div className="p-6 text-xl font-bold text-blue-600">
        HelloBooks AI
        <p className="text-xs text-gray-400">Restaurant Edition</p>
      </div>

      <nav className="px-4 space-y-2">
        {item("dashboard", "Dashboard")}
        {item("inventory", "Inventory")}
        {item("reports", "Reports")}
      </nav>
    </aside>
  );
}
