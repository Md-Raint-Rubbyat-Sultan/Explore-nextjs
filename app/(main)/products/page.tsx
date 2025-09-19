import ProductCard from "@/components/ProductCard";
import React from "react";

type Props = {};

export interface Phone {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  stock: number;
  rating: number;
  description: string;
}

const getAllProducts = async () => {
  const data = await fetch("http://localhost:5000/products");
  return await data.json();
};

const ProductPage: React.FC<Props> = async () => {
  const products = (await getAllProducts()) as Phone[];

  console.log(products);
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Available Phones</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
