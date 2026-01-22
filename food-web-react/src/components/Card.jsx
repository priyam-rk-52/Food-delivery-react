import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";

function Card({ item }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    // Dispatch item to Redux cart
    dispatch(
      addItem({
        id: item.id,            // MUST have unique id
        name: item.food_name,   // Cart slice expects 'name'
        price: item.price,
        image: item.image,
        qty: 1,                 // Initial quantity
      })
    );
  };

  return (
    <div className="w-[200px] p-4 bg-white rounded shadow flex flex-col items-center gap-2 hover:scale-105 transition-transform">
      <img
        src={item.image}
        alt={item.food_name}
        className="w-full h-32 object-cover rounded"
      />
      <h3 className="font-semibold text-lg text-center">{item.food_name}</h3>
      <p className="text-green-600 font-bold">₹{item.price}</p>
      <button
        onClick={handleAdd}
        className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Card;
