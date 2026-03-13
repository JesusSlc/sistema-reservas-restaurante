import { useState } from "react";

function FormularioReserva({ agregarReserva }) {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [personas, setPersonas] = useState(1);

  const fechaMinima = new Date().toISOString().split("T")[0];

  const manejarEnvio = (e) => {
    e.preventDefault();

    const nuevaReserva = { nombre, fecha, hora, personas };
    agregarReserva(nuevaReserva);

    setNombre("");
    setFecha("");
    setHora("");
    setPersonas(1);
  };

  return (
    <form
      onSubmit={manejarEnvio}
      style={{ width: "393px", fontFamily: "sans-serif" }}
    >
      <h2 style={{ color: "#111827", marginBottom: "24px" }}>Reservar Mesa</h2>

      <div style={{ marginBottom: "16px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", color: "#374151" }}
        >
          Nombre
        </label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            backgroundColor: "#F3F4F6",
            boxSizing: "border-box",
          }}
          required
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", color: "#374151" }}
        >
          Fecha
        </label>
        <input
          type="date"
          value={fecha}
          min={fechaMinima}
          onChange={(e) => setFecha(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            backgroundColor: "#F3F4F6",
            boxSizing: "border-box",
          }}
          required
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", color: "#374151" }}
        >
          Hora
        </label>
        <input
          type="time"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            backgroundColor: "#F3F4F6",
            boxSizing: "border-box",
          }}
          required
        />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", color: "#374151" }}
        >
          Cantidad de Personas
        </label>
        <input
          type="number"
          min="1"
          max="20"
          value={personas}
          onChange={(e) => setPersonas(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            backgroundColor: "#F3F4F6",
            boxSizing: "border-box",
          }}
          required
        />
      </div>

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "16px",
          backgroundColor: "#1F2937",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Confirmar Reserva
      </button>
    </form>
  );
}

export default FormularioReserva;
