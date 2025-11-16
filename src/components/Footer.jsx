export default function Footer() {
  return (
    <footer
      style={{
        background: "#cbb4e4",
        padding: "20px",
        marginTop: "20px",
        textAlign: "center",
      }}
    >
      <a href="https://instagram.com" style={{ margin: "10px" }}>
        <i className="bi bi-instagram"></i>
      </a>

      <a href="https://facebook.com" style={{ margin: "10px" }}>
        <i className="bi bi-facebook"></i>
      </a>

      <a href="https://twitter.com" style={{ margin: "10px" }}>
        <i className="bi bi-twitter-x"></i>
      </a>

      <br />
      <p>Enlaces oficiales del IES</p>
    </footer>
  );
}