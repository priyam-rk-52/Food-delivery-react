import React, { createContext, useState } from "react";
import { food_items } from "../food";

export const dataContext = createContext();

function UserContext({ children }) {
  const [cate, setCate] = useState(food_items);  // Filtered items
  const [input, setInput] = useState("");        // Search input
  const [showCart, setShowCart] = useState(false); // Cart open/close

  return (
    <dataContext.Provider
      value={{
        cate,
        setCate,
        input,
        setInput,
        showCart,
        setShowCart,
      }}
    >
      {children}
    </dataContext.Provider>
  );
}

export default UserContext;
