import Navbar from "@/components/Navbar";
import React from "react";

type Props = {
  children: React.ReactNode;
};

// template file will rerender the stats

const MainLayout: React.FC<Props> = ({ children }) => {
  return (
    <section>
      <Navbar />
      <section className="min-h-dvh">{children}</section>
    </section>
  );
};

export default MainLayout;
