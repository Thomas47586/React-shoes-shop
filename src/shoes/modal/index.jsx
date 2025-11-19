import React from "react";
// product, isOpen, onClose

export default function Modal(props) {
  const { selectedProps } = props;

  if (!selectedProps) return null;
  console.log(selectedProps.image);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-xl shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
        {/* Nút đóng */}
        <button className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl font-bold">
          &times;
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Hình ảnh */}
          <div className="md:w-1/2 flex justify-center items-center">
            <img
              src={selectedProps.image}
              alt={selectedProps.name}
              className="w-full max-w-sm object-contain"
            />
          </div>

          {/* Thông tin sản phẩm */}
          <div className="md:w-1/2 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">{selectedProps.name}</h2>
              <p className="text-gray-700 mb-2">
                {selectedProps.shortDescription}
              </p>
              <p className="text-gray-600 mb-2">{selectedProps.description}</p>
              <p className="text-lg font-semibold mb-2">
                Price: ${selectedProps.price}
              </p>
              <p className="text-gray-500">
                Quantity: {selectedProps.quantity}
              </p>
            </div>
            <button className="mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
