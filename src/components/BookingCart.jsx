function BookingCart({ bookings, removeBooking }) {
  const totalAmount = bookings.reduce(
    (sum, movie) => sum + movie.price,
    0
  );

  return (
    <div
      style={{
        backgroundColor: "white",
        margin: "30px auto",
        padding: "20px",
        width: "80%",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: "#222", marginBottom: "15px" }}>Your Bookings</h2>

      {bookings.length === 0 && <p style={{ color: "#666", fontSize: "16px", textAlign: "center", padding: "20px 0" }}>No booking yet!</p>}

      {bookings.map((movie, index) => (
        <div key={index} style={{ marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img src={movie.image} alt={movie.title} style={{ width: "50px", height: "60px", objectFit: "cover", borderRadius: "4px" }} />
            <p style={{ margin: 0, color: "#222" }}>
              <strong>{movie.title}</strong> - <span style={{ color: "#eb4e62" }}>₹{movie.price}</span>
            </p>
          </div>
          <button
            onClick={() => removeBooking(index)}
            style={{
              backgroundColor: "#eb4e62",
              color: "white",
              border: "none",
              padding: "5px 12px",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Cancel
          </button>
        </div>
      ))}

      <hr />

      <h3 style={{ color: "#eb4e62" }}>
        Total Amount: ₹{totalAmount}
      </h3>
    </div>
  );
}

export default BookingCart;