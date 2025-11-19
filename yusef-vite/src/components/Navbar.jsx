import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#282c34",
        padding: "10px 20px",
        color: "white",
      }}
    >
      <h2>Mi Sitio</h2>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          margin: 0,
        }}
      >
        <li><a href="#" style={{ color: "white", textDecoration: "none" }}>Inicio</a></li>
        <li><a href="#" style={{ color: "white", textDecoration: "none" }}>Servicios</a></li>
        <li><a href="#" style={{ color: "white", textDecoration: "none" }}>Contacto</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;