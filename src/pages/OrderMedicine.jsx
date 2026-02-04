import React from "react";

const medicines = [
  {
    id: 1,
    name: "Paracetamol",
    price: "₹20",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 2,
    name: "Vitamin C",
    price: "₹150",
    image: "https://via.placeholder.com/100",
  },
  {
    id: 3,
    name: "Cough Syrup",
    price: "₹80",
    image: "https://via.placeholder.com/100",
  },
];

const OrderMedicine = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Medicines</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "20px",
        }}
      >
        {medicines.map((med) => (
          <div
            key={med.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <img src={med.image} alt={med.name} style={{ width: "80px" }} />
            <h4>{med.name}</h4>
            <p>{med.price}</p>
            <button
              style={{
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderMedicine;
