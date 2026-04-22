import { useEffect } from "react";

function ImageModal({ isOpen, onClose, image }) {
  // Handle ESC key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.classList.add("modal-open");
    }

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.classList.remove("modal-open");
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div id="modal">
      {/* CLOSE BUTTON (outside image box) */}
      <button className="modal-close" onClick={onClose}>
        &times;
      </button>

      <div className="modal-inner">
        <img src={image} alt="Property" />
      </div>
    </div>
  );
}

export default ImageModal;
