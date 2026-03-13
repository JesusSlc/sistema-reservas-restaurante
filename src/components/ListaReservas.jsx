function ListaReservas({ reservas, eliminarReserva }) {
  return (
    <div
      style={{
        width: "320px",
        padding: "24px",
        backgroundColor: "#F9FAFB",
        minHeight: "100vh",
        borderLeft: "1px solid #E5E7EB",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          color: "#111827",
          fontSize: "18px",
          marginBottom: "24px",
          textTransform: "uppercase",
        }}
      >
        Lista de Reservas
      </h2>

      {reservas.length === 0 ? (
        <p style={{ color: "#6B7280", fontSize: "14px" }}>
          No hay reservas registradas hoy.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {reservas.map((reserva, index) => (
            <li
              key={index}
              style={{
                backgroundColor: "#FFFFFF",
                padding: "16px",
                marginBottom: "12px",
                borderRadius: "8px",
                border: "1px solid #E5E7EB",
              }}
            >
              <p
                style={{
                  margin: "0 0 8px 0",
                  fontWeight: "bold",
                  color: "#1F2937",
                }}
              >
                {reserva.nombre}
              </p>
              <p
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "14px",
                  color: "#4B5563",
                }}
              >
                Fecha: {reserva.fecha} | Hora: {reserva.hora}
              </p>
              <p
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "14px",
                  color: "#4B5563",
                }}
              >
                Personas: {reserva.personas}
              </p>

              <button
                onClick={() => eliminarReserva(index)}
                style={{
                  backgroundColor: "#EF4444",
                  color: "white",
                  border: "none",
                  padding: "8px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "12px",
                  width: "100%",
                }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaReservas;
