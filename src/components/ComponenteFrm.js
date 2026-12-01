
import React, { useState } from 'react';

// Cargar las imagenes desde la carpeta img
const requireImages = require.context(
  '../img',
  false,
  /\.(png|jpe?g|svg)$/i
);

// Guardar las imagenes en un arreglo
const imagesKeys = requireImages.keys().sort();
const images = imagesKeys.map(requireImages);

const ComponenteFrm = () => {

  // Estado para controlar la imagen actual
  const [currentIndex, setCurrentIndex] = useState(0);

  // Funcion para avanzar a la siguiente imagen
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Funcion para retroceder a la imagen anterior
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="galeria-container">

      <h2>Galería de Imágenes</h2>

      {images.length > 0 ? (
        <div className="slider-wrapper">

          <button
            className="slider-btn prev-btn"
            onClick={prevSlide}
          >
            &#10094;
          </button>

          <div className="slide-content">

            <img
              src={images[currentIndex]}
              alt={`Imagen ${currentIndex + 1}`}
              className="slide-image"
            />

            <p className="slide-caption">
              Imagen {currentIndex + 1} de {images.length}
            </p>

          </div>

          <button
            className="slider-btn next-btn"
            onClick={nextSlide}
          >
            &#10095;
          </button>

        </div>
      ) : (
        <p>No hay imágenes en la carpeta img.</p>
      )}

    </div>
  );
};

export default ComponenteFrm;
