import { useDispatch, useSelector } from "react-redux";
import { changeShift } from "../features/shift/shiftSlice";

export default function ShiftSwitcher() {
  const dispatch = useDispatch();
  const shift = useSelector(state => state.shift.current);

  return (
    <div className="flex gap-2">
      {["Morning", "Lunch", "Dinner"].map(s => (
        <button
          key={s}
          onClick={() => dispatch(changeShift(s))}
          className={`px-4 py-2 rounded-lg font-medium
            ${shift === s ? "bg-blue-600 text-white" : "bg-white shadow"}`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
