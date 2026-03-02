import logo from "../assets/logo.png";

function Header({ totalTickets }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(235, 78, 98, 0.85)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        padding: "14px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        position: "sticky",
        top: "15px",
        zIndex: 100,
        margin: "0 20px",
        borderRadius: "12px",
      }}
    >
      <img
        src={logo}
        alt="logo"
        style={{ height: "35px", objectFit: "contain" }}
      />

      <div
        style={{
          backgroundColor: "white",
          color: "#eb4e62",
          padding: "6px 14px",
          borderRadius: "20px",
          fontWeight: "bold",
        }}
      >
        🎟 {totalTickets}
      </div>
    </div>
  );
}

export default Header;