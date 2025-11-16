import "./App.css";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import Aside from "./components/Aside";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="container-app" style={{ margin: "0 auto" }}>
      <Header />
      <Navigation />

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Sidebar />
        <Content />
      </div>

      <Aside />
      <Footer />
    </div>
  );
}

export default App;