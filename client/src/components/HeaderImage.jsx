import React from "react";
import { useState } from "react";

function HeaderImage({ imageUrl }) {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="header">
      <div
        className="header-img"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />
      <button className="view-photos">View Photos</button>
    </div>
  );
}

export default HeaderImage;
