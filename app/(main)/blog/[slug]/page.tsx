import React from "react";

type Props = { params: Promise<{ slug: string }> };

const BlogDetails: React.FC<Props> = async ({ params }) => {
  return (
    <div>
      <h1>This is BlogDetails component {(await params).slug}</h1>
    </div>
  );
};

export default BlogDetails;
