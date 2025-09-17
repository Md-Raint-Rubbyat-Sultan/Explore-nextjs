import React from "react";

type Props = { children: React.ReactNode };

const DashboardLayout: React.FC<Props> = ({ children }) => {
  return (
    <section>
      <section>{children}</section>
    </section>
  );
};

export default DashboardLayout;
