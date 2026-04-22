import { useState } from "react";
import Navbar from "./components/Navbar";
import Properties from "./components/Properties";
import PropertyImage from "./assets/property1.jpg";
import "./App.css";
import HeaderImage from "./components/HeaderImage";
import ImageModal from "./components/ImageModal";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [properties] = useState([
    {
      title: "Elegant 3-Bedroom Apartment with City Views",
      address: "Kindaruma Road, Kilimani, Nairobi",
      about: `Welcome to this elegant and thoughtfully designed 3-bedroom apartment nestled in the vibrant yet serene neighborhood of Kilimani.
This home offers a perfect balance of modern comfort and everyday convenience, making it ideal for families or professionals seeking a refined living experience.

Step into a spacious open-plan living and dining area filled with natural light, complemented by large windows that offer stunning views of the Nairobi skyline.
The contemporary kitchen is fitted with sleek cabinetry, ample storage space, and quality finishes, making it both functional and visually appealing.

Each bedroom is generously sized, with the master bedroom featuring an en-suite bathroom and built-in wardrobes for added convenience.
The apartment is designed to provide a warm and welcoming atmosphere, with clean lines, modern finishes, and a layout that maximizes both space and comfort.

Located just minutes away from shopping malls, top-rated schools, restaurants, and major transport routes, this property ensures you are always connected while still enjoying a peaceful residential setting.

Whether you're relaxing at home, entertaining guests, or enjoying the surrounding amenities, this apartment offers a lifestyle of comfort, accessibility, and understated luxury.`,
      id: 1,
      amenities: [
        {
          title: "Wireless Internet",
          icon: "fa-solid fa-wifi",
        },
        {
          title: "Pets Allowed",
          icon: "fa-solid fa-paw",
        },
      ],
      prices: [
        {
          title: "Per night",
          value: "Ksh. 3800",
        },
        {
          title: "Extra people",
          value: "No Charge",
        },
      ],
    },
  ]);

  return (
    <>
      <Navbar />
      <HeaderImage imageUrl={PropertyImage} onOpen={() => setModalOpen(true)} />
      <div className="container">
        <Properties properties={properties} />
      </div>
      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        image={PropertyImage}
      />
    </>
  );
}

export default App;
