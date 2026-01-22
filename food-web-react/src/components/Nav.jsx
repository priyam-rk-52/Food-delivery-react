import React, { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav() {
  const { input, setInput, setCate, setShowCart } = useContext(dataContext);
  const cartItems = useSelector((state) => state.cart.items || []);

  const totalQty = cartItems.reduce((total, item) => total + item.qty, 0);

  // Filter food items based on search input
  useEffect(() => {
    const filteredList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.trim().toLowerCase())
    );
    setCate(filteredList);
  }, [input, setCate]);

  return (
    <div className="w-full h-[100px] flex justify-between items-center px-8">
      {/* Logo */}
      <div className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl">
        <MdFastfood className="w-[30px] h-[30px] text-green-500" />
      </div>

      {/* Search bar */}
      <form
        className="w-[60%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <IoSearch className="text-green-500 w-[20px] h-[20px]" />
        <input
          type="text"
          placeholder="Search Items..."
          className="w-[100%] outline-none text-[20px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>

      {/* Cart button */}
      <div
        className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer hover:bg-gray-100 transition"
        onClick={() => setShowCart(true)}
      >
        {totalQty > 0 && (
          <span className="absolute top-0 right-2 bg-green-500 text-white text-[14px] font-bold px-2 rounded-full">
            {totalQty}
          </span>
        )}
        <LuShoppingBag className="w-[30px] h-[30px] text-green-500" />
      </div>
    </div>
  );
}

export default Nav;
