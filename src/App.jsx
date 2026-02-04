import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import Inventory from "./Pages/Inventory";
import Reports from "./Pages/Reports";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar page={page} setPage={setPage} />

      {page === "dashboard" && <Dashboard />}
      {page === "inventory" && <Inventory />}
      {page === "reports" && <Reports />}
    </div>
  );
}
