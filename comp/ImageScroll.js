// src/components/ImageScroll.js
import React, { useState } from "react";

function ImageScroll({ images }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  return (
    <div className="image-scroll">
      <button onClick={prevImage}>Previous</button>
      <img src={images[currentImageIndex]} alt="Scheme" />
      <button onClick={nextImage}>Next</button>
    </div>
  );
}

export default ImageScroll;
