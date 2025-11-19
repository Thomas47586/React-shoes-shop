/**
 * 1. Nhận Shoes từ shoesStore
 * 2. Tách riêng từng item => truyền xuống Shoes Item
 */

import ProductItem from "../ProductItem";

export default function ProductList(props) {
  const { shoesProps, onSelect } = props;

  const renderItem = () => {
    return shoesProps.map((shoes) => (
      <ProductItem key={shoes.id} itemProps={shoes} onSelect={onSelect} />
    ));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">{renderItem()}</div>
  );
}
