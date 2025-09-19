import Counter from "@/components/Counter";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

type Props = {};

export const metadata: Metadata = {
  title: {
    template: "%s",
    default: "Home",
  },
};

const HomePage: React.FC<Props> = () => {
  return (
    <div>
      <h1>This is HomePage component</h1>
      <Image
        src={"https://picsum.photos/500/500"}
        alt=""
        width={500}
        height={500}
        placeholder="blur"
        blurDataURL="data:image/jpeg;"
        loading="lazy"
      />
      <Counter />
    </div>
  );
};

export default HomePage;
