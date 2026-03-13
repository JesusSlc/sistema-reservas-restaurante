import { useState, useEffect } from "react";
import FormularioReserva from "./components/FormularioReserva";
import ListaReservas from "./components/ListaReservas";

function App() {
  const [reservas, setReservas] = useState([]);
  const [reservasOrdenadas, setReservasOrdenadas] = useState([]);
  const [mensajeConflicto, setMensajeConflicto] = useState("");

  useEffect(() => {
    const ordenadas = [...reservas].sort((a, b) => {
      const fechaHoraA = new Date(`${a.fecha}T${a.hora}`);
      const fechaHoraB = new Date(`${b.fecha}T${b.hora}`);
      return fechaHoraA - fechaHoraB;
    });
    setReservasOrdenadas(ordenadas);

    if (mensajeConflicto) {
      const timer = setTimeout(() => setMensajeConflicto(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [reservas, mensajeConflicto]);

  const agregarReserva = (nuevaReserva) => {
    const existeConflicto = reservas.some(
      (reserva) =>
        reserva.fecha === nuevaReserva.fecha &&
        reserva.hora === nuevaReserva.hora
    );

    if (existeConflicto) {
      setMensajeConflicto(
        `Conflicto: Ya existe una reserva para el ${nuevaReserva.fecha} a las ${nuevaReserva.hora}.`
      );
      return;
    }

    setReservas([...reservas, nuevaReserva]);
  };

  const eliminarReserva = (indexAEliminar) => {
    const nuevasReservas = reservasOrdenadas.filter(
      (_, index) => index !== indexAEliminar
    );
    setReservas(nuevasReservas);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
        position: "relative",
      }}
    >
      {mensajeConflicto && (
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#EF4444",
            color: "white",
            padding: "12px 24px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          {mensajeConflicto}
        </div>
      )}

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: "50px",
        }}
      >
        <FormularioReserva agregarReserva={agregarReserva} />
      </div>
      <ListaReservas
        reservas={reservasOrdenadas}
        eliminarReserva={eliminarReserva}
      />
    </div>
  );
}

export default App;
