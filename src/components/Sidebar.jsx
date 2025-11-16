import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const heroes = ["Iron Man", "Spider-Man", "Hulk", "Thor", "Black Widow", "Captain America"];

export default function Sidebar() {
  return (
    <aside
      style={{
        background: "#c5f542",
        padding: "20px",
        width: "250px",
        minHeight: "400px",
      }}
    >
      <h3>Selecciona un héroe</h3>

      <Autocomplete
        options={heroes}
        renderInput={(params) => <TextField {...params} label="Héroes Marvel" />}
      />

      <br />

      <h3>Video recomendado</h3>
      <iframe
        width="100%"
        height="200"
        src="https://www.youtube.com/embed/q6EoRBvdVPQ?si=uKpmImqn25dX0rbP"
        title="YouTube video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </aside>
  );
}


