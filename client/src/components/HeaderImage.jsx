import React from "react";

function HeaderImage({ imageUrl, onOpen }) {
  return (
    <div className="header">
      <div
        className="header-img"
        style={{ backgroundImage: `url(${imageUrl})` }}
        onClick={onOpen}
      >
        <button className="view-photos">View Photos</button>
      </div>
    </div>
  );
}

export default HeaderImage;
