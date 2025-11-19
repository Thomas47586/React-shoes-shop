/**
 * 1. Hiển thị hình ảnh, tên, giá
 * 2. Khi vào
 */

export default function ProductItem(props) {
  const { itemProps, onSelect } = props;
  return (
    <div className="border rounded-md shadow-sm p-5 hover:shadow-lg transition">
      <img
        src={itemProps.image}
        alt={itemProps.name}
        className="w-full h-[220px] object-contain mb-4"
      />

      <h2 className="text-lg font-medium mb-2">{itemProps.name}</h2>

      <p className="text-gray-700 mb-3">{itemProps.price} $</p>

      <button
        onClick={() => {
          onSelect(itemProps);
        }}
        className="bg-black text-white py-2 px-4 text-sm rounded hover:opacity-80"
      >
        add to carts 🛒
      </button>
    </div>
  );
}
