import React from "react";

function Properties({ properties }) {
  return (
    <>
      <div className="heading">
        {properties.map(({ title, address, about, id }) => (
          <div key={id}>
            <h1>{title}</h1>
            <p>{address}</p>
            <hr />
            <div className="about">
              <h3>About this listing</h3>
              <p>{about}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Properties;
