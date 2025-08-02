import React from "react";
import { Link } from "react-router-dom";
import "./Properties.css"; // Keep your styling
import property1 from "../pictures/house-1.jpg";
import property2 from "../pictures/villa.avif";
import property3 from "../pictures/house-2.jpg";
import property4 from "../pictures/house-2.jpg";

const Properties = () => {
  // Indian property list
  const properties = [
    { id: 1, title: "Luxury Villa", price: "₹4.5 Crore", image: property1, location: "Delhi NCR" },
    { id: 2, title: "Modern Apartment", price: "₹1.2 Crore", image: property2, location: "Pune, Maharashtra" },
    { id: 3, title: "Beachfront Condo", price: "₹2.8 Crore", image: property3, location: "Goa" },
    { id: 4, title: "Penthouse Suite", price: "₹6.0 Crore", image: property4, location: "Mumbai, Maharashtra" },
  ];

  return (
    <div className="properties-container">
      <h2 className="page-title">🏡 Available Properties</h2>
      <div className="properties-grid">
        {properties.map((property) => (
          <div className="property-card" key={property.id}>
            <img src={property.image} className="property-img" alt={property.title} />
            <div className="property-info">
              <h3 className="property-title">{property.title}</h3>
              <p className="property-location">📍 {property.location}</p>
              <p className="property-price">💰 {property.price}</p>
              <Link to={`/properties/${property.id}`} className="view-details-btn">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Properties;
