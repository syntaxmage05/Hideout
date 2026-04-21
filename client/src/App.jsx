import { useState } from "react";
import Navbar from "./components/Navbar";
import Properties from "./components/Properties";
import "./App.css";

function App() {
  const [properties, setProperties] = useState([
    {
      title: "This is my first listing",
      address: "This is the address of my first listing",
      about: "this is the about",
      id: 1,
    },
    {
      title: "This is my second listing",
      address: "This is the address of my second listing",
      about: "this is the about",
      id: 2,
    },
  ]);
  return (
    <>
      <Navbar />
      <div className="container">
        <Properties properties={properties} />
      </div>
    </>
  );
}

export default App;
