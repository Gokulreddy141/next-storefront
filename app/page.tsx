// app/page.tsx
import { Product } from "../types";
import AddToCartButton from "./components/AddToCartButton"; // IMPORT THE NEW BUTTON

async function getProducts(): Promise<Product[]> {
  const res = await fetch('http://localhost:5003/api/products', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen p-12 bg-gray-50 text-gray-900">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Next.js Storefront</h1>
        <p className="mb-8 text-gray-600">These products are being pulled live from the .NET SQLite Database!</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-2xl font-bold text-blue-600 mb-4">${product.price.toFixed(2)}</p>
              
              <div className="mt-auto">
                <p className="text-sm text-gray-500 mb-4">In Stock: {product.stockQuantity}</p>
                {/* USE OUR NEW CLIENT COMPONENT HERE */}
                <AddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}