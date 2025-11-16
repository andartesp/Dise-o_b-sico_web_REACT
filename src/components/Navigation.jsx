export default function Navigation() {
  return (
    <nav
      style={{
        background: "#ff914d",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        fontSize: "1.2rem",
        fontWeight: "bold",
        color: "white"
      }}
    >
      <a href="#" style={{ color: "white", textDecoration: "none" }}>
        <i className="bi bi-house-door-fill"></i> Inicio
      </a>

      <a href="#" style={{ color: "white", textDecoration: "none" }}>
        <i className="bi bi-envelope-fill"></i> Contacto
      </a>

      <a href="#" style={{ color: "white", textDecoration: "none" }}>
        <i className="bi bi-tools"></i> Servicios
      </a>
    </nav>
  );
}