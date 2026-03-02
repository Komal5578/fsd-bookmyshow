import { useState } from "react";

function MovieCard({ movie, addBooking }) {
  const [quantity, setQuantity] = useState(1);

  const handleBook = () => {
    for (let i = 0; i < quantity; i++) {
      addBooking(movie);
    }
    setQuantity(1);
  };

  return (
    <div
      style={{
        width: "100%",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Movie Image */}
      <img
        src={movie.image}
        alt={movie.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
        }}
      />

      {/* Content Section */}
      <div
  style={{
    padding: "10px",
    textAlign: "left",
    backgroundColor: "white",
  }}
>
  <h4
    style={{
      margin: "5px 0",
      fontSize: "17px",
      fontWeight: "600",
      color: "#111",
    }}
  >
    {movie.title}
  </h4>

  <p
    style={{
      margin: "4px 0",
      fontSize: "14px",
      color: "#666",
    }}
  >
    {movie.type}
  </p>

  <p
    style={{
      margin: "6px 0",
      color: "#eb4e62",
      fontWeight: "bold",
      fontSize: "16px",
    }}
  >
    ₹{movie.price * quantity}
  </p>

  {/* Ticket Quantity Selector */}
  <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "10px 0" }}>
    <span style={{ color: "#222", fontSize: "13px" }}>Tickets:</span>
    <button
      onClick={() => setQuantity(Math.max(1, quantity - 1))}
      style={{
        backgroundColor: "#eb4e62",
        color: "white",
        border: "none",
        padding: "2px 8px",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      -
    </button>
    <span style={{ fontWeight: "bold", color: "#222", minWidth: "16px", textAlign: "center", fontSize: "14px" }}>{quantity}</span>
    <button
      onClick={() => setQuantity(quantity + 1)}
      style={{
        backgroundColor: "#eb4e62",
        color: "white",
        border: "none",
        padding: "2px 8px",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      +
    </button>
  </div>

  <button
    onClick={handleBook}
    style={{
      backgroundColor: "#eb4e62",
      color: "white",
      border: "none",
      padding: "8px 14px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
      width: "100%",
      marginTop: "10px",
    }}
  >
    Book Now
  </button>
</div>
    </div>
  );
}

export default MovieCard;