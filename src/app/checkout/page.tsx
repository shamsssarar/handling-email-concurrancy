// app/checkout/page.tsx (or wherever your checkout component lives)
'use client';

import { useState } from 'react';

export default function CheckoutPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    
    // Example payload - this would usually come from your cart state
    const orderPayload = {
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      totalAmount: 45.98,
      items: [
        { name: 'Wireless Mouse', quantity: 1, price: 25.99 },
        { name: 'Mousepad', quantity: 1, price: 19.99 },
      ],
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload),
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      const data = await response.json();
      alert(data.message); // Replace with a polished toast notification
      
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <button
        onClick={handlePlaceOrder}
        disabled={isSubmitting}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {isSubmitting ? 'Processing...' : 'Place Order'}
      </button>
    </div>
  );
}