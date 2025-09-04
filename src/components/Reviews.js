import React, { useState } from "react";

const reviews = [
  {
    name: "Ananya",
    rating: 5,
    text:"The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters..."
  },
  {
    name: "Rohit",
    rating: 4,
    text:"The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters..."
  },
  {
    name: "Priya",
    rating: 5,
    text:"The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters..."
  },
  {
    name: "Karthik",
    rating: 4,
    text:"The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters..."
  },
];

const Review = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div style={{ padding: "20px", backgroundColor: "lavenderblush" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Student Reviews</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {reviews.map((review, index) => (
          <div
            key={index}
            onClick={() => setSelectedIndex(index)}
            style={{
              cursor: "pointer",
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow:
                selectedIndex === index
                  ? "0 0 15px 4px rgba(0, 123, 255, 0.6)" // highlight effect
                  : "0 4px 8px rgba(0,0,0,0.1)",
              backgroundImage:
                'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
              transition: "box-shadow 0.3s ease"
            }}
          >
            <h3>{review.name}</h3>
            <p style={{ color: "gold", fontSize: "18px" }}>
              {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
            </p>
            <p style={{ color: "#555" }}>{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Review;
