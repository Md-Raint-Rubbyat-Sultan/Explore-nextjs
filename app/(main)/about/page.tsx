import React from "react";
import style from "./About.module.css";

type Props = {};

const AboutPage: React.FC<Props> = () => {
  return (
    <div>
      <h1 className={style["text-about"]}>This is AboutPage component</h1>
    </div>
  );
};

export default AboutPage;
