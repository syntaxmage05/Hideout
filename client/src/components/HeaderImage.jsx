import React from "react";

function HeaderImage({ imageUrl }) {
  return (
    <div className="header">
      <div
        className="header-img"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />
    </div>
  );
}

export default HeaderImage;
