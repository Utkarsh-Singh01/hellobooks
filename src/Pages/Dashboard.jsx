import ShiftSwitcher from "../components/ShiftSwitcher";
import QuickEntry from "../components/QuickEntry";
import LiveInsights from "../components/LiveInsights";
import Footer from "../components/Footer";
import InventoryPanel from "../components/InventoryPanel";

export default function Dashboard() {
  return (
    <main className="flex-1 p-6 space-y-6">
      <ShiftSwitcher />
      <QuickEntry />
      <LiveInsights />
      <InventoryPanel />
      <Footer />
    </main>
  );
}
