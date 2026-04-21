import React from "react";

function Properties({ properties }) {
  return (
    <>
      <div className="heading">
        {properties.map(({ title, address, about, id, amenities }) => (
          <div key={id}>
            <h1>{title}</h1>
            <p>{address}</p>
            <hr />
            <div className="about">
              <h3>About this listing</h3>
              <p>{about}</p>
            </div>
            <div className="lists">
              <hr />
              <div className="amenities list">
                <div className="title">
                  <strong>Amenities</strong>
                </div>
                <div className="content">
                  <div className="list-item">
                    {amenities.map(({ title, icon }) => (
                      <>
                        <i className={`${icon} fa fa-lg`}></i>
                        <span>{title}</span>
                      </>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Properties;
