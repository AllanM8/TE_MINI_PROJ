import React from "react";
import { useParams } from "react-router-dom";
import house1 from "../pictures/house-1.jpg";
import house2 from "../pictures/house-2.jpg";
import house3 from "../pictures/house-3.jpg";

// Updated property list with Indian data
const properties = [
  {
    id: 1,
    image: house1,
    title: "Luxury Apartment",
    location: "Mumbai, Maharashtra",
    price: "₹3.5 Crore",
    description: "Experience sea-view luxury living in South Mumbai with this premium 3BHK apartment in a gated society.",
  },
  {
    id: 2,
    image: house2,
    title: "Modern Villa",
    location: "Bangalore, Karnataka",
    price: "₹2.2 Crore",
    description: "This modern villa in Whitefield offers private lawn, terrace garden, and smart home automation.",
  },
  {
    id: 3,
    image: house3,
    title: "Cozy Office",
    location: "Gurgaon, Haryana",
    price: "₹1.4 Crore",
    description: "An ideal commercial space in Cyber City, Gurgaon. Well-connected with metro and corporate parks.",
  },
];

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return <div className="text-center mt-5">Property not found</div>;
  }

  return (
    <div className="container my-5">
      <div className="card shadow border-0 rounded-4">
        <img
          src={property.image}
          alt={property.title}
          className="card-img-top"
          style={{ height: "400px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h2 className="card-title fw-bold">{property.title}</h2>
          <p className="text-muted mb-1">📍 {property.location}</p>
          <p className="text-success fw-bold fs-4">💰 {property.price}</p>
          <p className="mt-3">{property.description}</p>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
