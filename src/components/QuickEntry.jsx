import { useDispatch, useSelector } from "react-redux";
import { addTransaction } from "../features/transactions/transactionSlice";

export default function QuickEntry() {
  const dispatch = useDispatch();
  const shift = useSelector(state => state.shift.current);

  const add = (type, amount) => {
    dispatch(addTransaction({ type, amount, shift }));
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h3 className="font-semibold mb-3">Quick Entry ({shift})</h3>

      <div className="flex gap-3">
        <button onClick={() => add("Cash Sale", 500)}
          className="bg-green-600 text-white px-4 py-2 rounded">
          + Cash
        </button>

        <button onClick={() => add("UPI Sale", 800)}
          className="bg-indigo-600 text-white px-4 py-2 rounded">
          + UPI
        </button>

        <button onClick={() => add("Expense", -300)}
          className="bg-red-500 text-white px-4 py-2 rounded">
          + Expense
        </button>
      </div>
    </div>
  );
}
