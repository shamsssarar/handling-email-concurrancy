"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// 1. Mock Data
const MOCK_PRODUCTS = [
  { id: "p1", name: "Mechanical Keyboard", price: 120.0 },
  { id: "p2", name: "Wireless Mouse", price: 45.99 },
  { id: "p3", name: "Desk Mat", price: 25.0 },
  { id: "p4", name: "Monitor Stand", price: 60.5 },
];

// Types
type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function StoreFront() {
  const router = useRouter();
  // State Management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cart Logic
  const addToCart = (product: (typeof MOCK_PRODUCTS)[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Submit Handler
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setIsSubmitting(true);

    // 2. Construct the payload using the form inputs
    const orderPayload = {
      customerName,
      customerEmail, // Grabbed directly from user input
      totalAmount: cartTotal,
      items: cart.map(({ name, quantity, price }) => ({
        name,
        quantity,
        price,
      })),
    };

    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      // 1. First, grab the raw response as text, NOT json
      const rawText = await response.text();

      // 2. Log it to the browser console so you can see the HTML or error message
      console.log("RAW SERVER RESPONSE:", rawText);

      // 3. Now try to parse that text back into JSON safely
      let data;
      try {
        data = JSON.parse(rawText);
      } catch (parseError) {
        console.error("Failed to parse JSON. The server sent HTML instead.");
        throw new Error("Server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data.error || "Failed to place order");
      }

      alert("Order placed successfully! Check your email.");
      setCart([]);
      setCustomerName("");
      setCustomerEmail("");
      router.push("/success");
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 grid md:grid-cols-2 gap-12">
      {/* Left Column: Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Products</h2>
        <div className="grid gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="p-4 border rounded-lg flex justify-between items-center shadow-sm"
            >
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-gray-600">${product.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="px-4 py-2 bg-gray-900 text-white text-sm rounded hover:bg-gray-800 transition-colors"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Cart & Checkout Form */}
      <div className="bg-gray-50 p-6 rounded-xl border text-gray-900">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500 mb-8">Cart is empty.</p>
        ) : (
          <ul className="mb-6 space-y-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between text-sm text-gray-800"
              >
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span className="font-medium text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
            <li className="flex justify-between font-bold text-lg pt-4 border-t border-gray-300 text-gray-900">
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </li>
          </ul>
        )}

        <form onSubmit={handlePlaceOrder} className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium mb-1 text-gray-700"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full p-2 border border-gray-300 bg-white text-gray-900 rounded focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1 text-gray-700"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="w-full p-2 border border-gray-300 bg-white text-gray-900 rounded focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              placeholder="john@example.com"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || cart.length === 0}
            className="w-full mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Processing..." : "Place Order & Send Email"}
          </button>
        </form>
      </div>
    </div>
  );
}
