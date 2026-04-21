import React from "react";
import { useState } from "react";
import Amenities from "./Amenities";

function Properties({ properties }) {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <>
      <div className="heading">
        {properties.map(({ title, address, about, id, amenities, prices }) => {
          const isExpanded = expandedId === id;

          return (
            <div key={id}>
              <h1>{title}</h1>
              <p>{address}</p>
              <hr />
              <div className="about">
                <h3>About this listing</h3>
                <p className={isExpanded ? "" : "contracted"}>{about}</p>
                <button
                  className="more"
                  onClick={() => setExpandedId(isExpanded ? null : id)}
                >
                  {isExpanded ? "- Less" : "+ More"}
                </button>
              </div>
              <div className="lists">
                <hr />
                <div className="amenities list">
                  <Amenities
                    title="Amenities"
                    amenities={amenities}
                    renderItem={({ title, icon }) => (
                      <>
                        <i className={`${icon} fa fa-lg`}></i>
                        <span>{title}</span>
                      </>
                    )}
                  />
                </div>
                <div className="prices list">
                  <Amenities
                    title="Prices"
                    amenities={prices}
                    renderItem={({ title, value }) => (
                      <>
                        {title}: <strong>{value}</strong>
                      </>
                    )}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Properties;
