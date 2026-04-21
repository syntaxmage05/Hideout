import React from "react";

function Amenities({ amenities, title, renderItem }) {
  return (
    <>
      <div className="title">
        <strong>{title}</strong>
      </div>
      <div className="content">
        {amenities.map((amenity, id) => (
          <div className="list-item" key={id}>
            {renderItem(amenity)}
          </div>
        ))}
      </div>
    </>
  );
}

export default Amenities;
