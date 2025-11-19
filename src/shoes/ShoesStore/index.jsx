/**
 * 1. Get data json
 * 2. Truyền data xuống ShoesList
 * 3. Tạo State cho shoes
 */

import { useState } from "react";
import ProductList from "../ProductList";
import Modal from "../Modal";
import data from "../data.json";

export default function ShoesStore() {
  // 1. Get data json
  const [shoes] = useState(data);

  // 2. create State shoes
  const [selected, setSelected] = useState(null);

  // 3. Function handle select
  const handleSelected = (picked) => {
    setSelected(picked);
  };

  return (
    <div className="max-w-[1200px] mx-auto py-10">
      <h1 className="text-3xl font-semibold text-center mb-10">Shoes shop</h1>

      {/* Truyền data xuống ShoesList */}
      <ProductList shoesProps={shoes} onSelect={handleSelected} />
      <Modal selectedProps={selected} />
    </div>
  );
}
