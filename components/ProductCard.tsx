import { Phone } from "@/app/(main)/products/page";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = { product: Phone };

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <Image
        src={product.image}
        alt={product.name}
        width={500}
        height={500}
        placeholder="blur"
        blurDataURL="data:image/jpg"
        priority={false}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="text-xl font-bold mt-2">${product.price}</p>
        <Link
          href={`/products/${product.id}`}
          className="mt-3 inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
