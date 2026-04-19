// app/components/AddToCartButton.tsx
'use client'; // This tells Next.js this component runs in the browser

import { Product } from "../../types";

export default function AddToCartButton({ product }: { product: Product }) {
  // We use the same hardcoded user ID that our React MFE is listening for
  const TEST_USER_ID = "user-123";

  const handleAddToCart = async () => {
    try {
      // We POST to your Node.js Cart Service on Port 5004
      const response = await fetch(`http://localhost:5004/api/cart/${TEST_USER_ID}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        }),
      });

      if (response.ok) {
        // A simple alert so we know it worked!
        alert(`✅ ${product.name} added to cart!`);
      } else {
        alert('❌ Failed to add item to cart.');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  return (
    <button 
      onClick={handleAddToCart}
      className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition-colors"
    >
      Add to Cart
    </button>
  );
}