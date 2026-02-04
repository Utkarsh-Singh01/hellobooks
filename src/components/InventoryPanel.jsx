import { useSelector } from "react-redux";

export default function InventoryPanel() {
  const items = useSelector((state) => state.inventory.items);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg font-semibold mb-4">Inventory Status</h3>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-3 rounded-lg flex justify-between items-center
              ${item.stock < item.min
                ? "bg-red-50 border-l-4 border-red-500"
                : "bg-green-50 border-l-4 border-green-500"}`}
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-xs text-gray-500">
                Stock: {item.stock}kg
              </p>
            </div>

            {item.stock < item.min ? (
              <span className="text-xs text-red-600 font-semibold">
                AI: Reorder soon
              </span>
            ) : (
              <span className="text-xs text-green-600 font-semibold">
                Sufficient
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
