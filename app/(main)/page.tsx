import Counter from "@/components/Counter";
import React from "react";

type Props = {};

const HomePage: React.FC<Props> = () => {
  return (
    <div>
      <h1>This is HomePage component</h1>
      <Counter />
    </div>
  );
};

export default HomePage;
