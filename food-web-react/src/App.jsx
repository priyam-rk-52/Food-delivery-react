import React from "react";
import { dataContext } from "./context/UserContext";
import { useContext } from "react";
import Nav from "./components/Nav";
import Card from "./components/Card";
import Card2 from "./components/Card2";
import { Categories } from "./Category";
import { useSelector } from "react-redux";
import { food_items } from "./food";

function App() {
  const { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);
  const cartItems = useSelector((state) => state.cart.items || []);

  // Filter items based on search input
  React.useEffect(() => {
    const filtered = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.trim().toLowerCase())
    );
    setCate(filtered);
  }, [input, setCate]);

  const handleCategory = (cat) => {
    if (cat === "All") setCate(food_items);
    else setCate(food_items.filter((i) => i.food_category === cat));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-100">
      <Nav />

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 p-4">
        {Categories.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCategory(c.name)}
            className="bg-white p-2 rounded shadow flex flex-col items-center hover:bg-green-50 transition"
          >
            {c.icon}
            <span className="capitalize mt-1">{c.name.replace("_", " ")}</span>
          </button>
        ))}
      </div>

      {/* Food Items */}
      <div className="flex flex-wrap justify-center gap-5 p-4">
        {cate.map((i) => (
          <Card key={i.id} item={i} />
        ))}
      </div>

      {/* Cart Panel */}
      <div
        className={`fixed top-0 right-0 w-full md:w-[30%] h-full bg-white shadow transform ${
          showCart ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 z-50`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-green-600">Your Cart</h2>
          <button
            onClick={() => setShowCart(false)}
            className="text-2xl font-bold cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <Card2 key={item.id} item={item} />
              ))}

              <div className="mt-4 font-bold text-lg flex justify-between">
                <span>Total:</span>
                <span>₹{totalPrice}</span>
              </div>

              <button
                className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                onClick={() => alert(`Checkout - Total ₹${totalPrice}`)}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
