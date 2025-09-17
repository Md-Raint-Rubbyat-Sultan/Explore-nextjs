import React from "react";

type Props = { children: React.ReactNode };

const AuthLayout: React.FC<Props> = ({ children }) => {
  return (
    <section>
      <section>{children}</section>
    </section>
  );
};

export default AuthLayout;
