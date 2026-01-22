import React from "react";
import { useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeItem } from "../redux/cartSlice";
import { RiDeleteBin6Line } from "react-icons/ri";

function Card2({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center p-3 border-b hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded"
        />

        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-green-600 font-bold">₹{item.price}</p>

          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={() => dispatch(decrementQty(item.id))}
              className="border px-2 rounded hover:bg-gray-200 transition"
            >
              -
            </button>

            <span className="px-2">{item.qty}</span>

            <button
              onClick={() => dispatch(incrementQty(item.id))}
              className="border px-2 rounded hover:bg-gray-200 transition"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <RiDeleteBin6Line
        onClick={() => dispatch(removeItem(item.id))}
        className="text-red-500 cursor-pointer hover:text-red-700 transition"
        size={22}
      />
    </div>
  );
}

export default Card2;
