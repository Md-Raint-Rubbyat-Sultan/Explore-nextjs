import React from "react";

type Props = { params: Promise<{ slug: string[] }> };

const CurrentParams: React.FC<Props> = async ({ params }) => {
  console.log(await params);
  return (
    <div>
      <h1>This is CurrentParams component {(await params).slug.join("/")}</h1>
    </div>
  );
};

export default CurrentParams;
