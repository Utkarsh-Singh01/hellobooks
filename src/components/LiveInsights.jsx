import { useSelector } from "react-redux";

export default function LiveInsights() {
  const transactions = useSelector(state => state.transactions);

  const total = transactions.reduce((a, t) => a + t.amount, 0);
  const status =
    total > 0 ? "📈 Profitable shift" : "⚠️ Loss detected";

  return (
    <div className="bg-black text-white p-5 rounded-xl">
      <h3 className="font-semibold">AI Live Insight</h3>
      <p className="mt-2">Net: ₹{total}</p>
      <p className="text-sm text-gray-400 mt-1">{status}</p>
    </div>
  );
}
