'use client'; 

import { Product } from "../../types";

export default function AddToCartButton({ product }: { product: Product }) {
  const TEST_USER_ID = "user-123";

  const handleAddToCart = async () => {
    try {
      // ✅ NEW CLOUD URL: Posting to your Render Node.js API
      const response = await fetch(`https://node-cart-service.onrender.com/api/cart/${TEST_USER_ID}/items`, {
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