import React from "react";
import style from "./About.module.css";
import { Metadata } from "next";

type Props = {};

export const metadata: Metadata = {
  title: {
    template: "%s",
    default: "About",
  },
};

const AboutPage: React.FC<Props> = () => {
  return (
    <div>
      <h1 className={style["text-about"]}>This is AboutPage component</h1>
    </div>
  );
};

export default AboutPage;
