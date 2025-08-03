import React from 'react';
import './CatGallery.css';

const CatGallery = ({ cats, onImageClick }) => {
  return (
    <div className="gallery">
      {cats.map((cat) => (
        <div className="gallery-item" key={cat.id}>
          <img
            src={cat.url}
            alt="cat"
            className="gallery-image"
            onClick={() => onImageClick(cat)}
          />
        </div>
      ))}
    </div>
  );
};

export default CatGallery;
