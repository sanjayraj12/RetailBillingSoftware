import React from 'react';
import './Category.css';

function Category({ CategoryName, imgUrl, numberOfItems, bgColor, isSelected, onClick }) {
  return (
    <div
      className={`category-card ${isSelected ? 'selected' : ''}`}
      style={{ backgroundColor: bgColor, cursor: "pointer" }}
      onClick={onClick}
    >
      <div className="category-img-container">
        <img src={imgUrl} alt={CategoryName} className="category-image" />
      </div>
      <div className="category-text">
        <h6 className="category-title">{CategoryName}</h6>
        <p className="category-items">{numberOfItems} Items</p>
      </div>
      {isSelected && <div className="active-category"></div>}
    </div>
  );
}

export default Category;
