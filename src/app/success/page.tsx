// app/success/page.tsx
import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Placed! 🎉</h1>
      <p className="text-lg text-gray-600 mb-8">
        Check your email for your order confirmation and receipt.
      </p>
      <Link 
        href="/shop" // Or wherever your shop page is
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        Return to Shop
      </Link>
    </div>
  );
}