import Image from "next/image";
import React from "react";

type Props = { params: Promise<{ id: string }> };

const getProduct = async (id: string) => {
  const data = await fetch(`http://localhost:5000/products/${id}`);
  return await data.json();
};

const ProductDetails: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const product = await getProduct(id);
  console.log(product);

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded shadow overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          placeholder="blur"
          blurDataURL="data:image/jpg"
          className="w-full h-96 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-500 text-lg mb-2">{product.brand}</p>
          <p className="text-2xl font-semibold mb-4">${product.price}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-sm text-gray-500">In stock: {product.stock}</p>
          <p className="text-sm text-gray-500">Rating: ⭐ {product.rating}</p>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
