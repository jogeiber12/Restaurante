import React, { useState } from "react";
import "./Reserva.css";

const ZONAS = ["Salón principal", "Terraza", "Barra", "Privado"];
const MESAS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function Reserva() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    fecha: "",
    hora: "",
    personas: "",
    zona: ZONAS[0],
    mesa: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleMesaSelect = (numero) => {
    setForm((prev) => ({ ...prev, mesa: numero }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.mesa) {
      alert("Por favor selecciona una mesa.");
      return;
    }

    // Aquí se conectará la lógica real de envío (API, email, WhatsApp, etc.)
    console.log("Datos de la reserva:", form);
    alert("¡Gracias! Tu reserva ha sido registrada.");
  };

  return (
    <div className="reserva-page">
      {/* Hero con imagen de fondo y tarjeta del formulario */}
      <section
        className="reserva-hero"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/img/fondo.png)`,
        }}
      >
        <div className="reserva-hero-overlay"></div>

        <div className="reserva-card">
          <h1>Reserva tu Mesa.</h1>

          <form className="reserva-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="nombre">Nombre:</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="correo">Correo:</label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="telefono">Teléfono:</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="fecha">Fecha:</label>
              <input
                type="date"
                id="fecha"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="hora">Hora:</label>
              <input
                type="time"
                id="hora"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="personas">Personas:</label>
              <input
                type="number"
                id="personas"
                name="personas"
                min="1"
                max="20"
                value={form.personas}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="zona">Zona:</label>
              <select
                id="zona"
                name="zona"
                value={form.zona}
                onChange={handleChange}
              >
                {ZONAS.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row mesa-row">
              <label>Mesa</label>
              <div className="mesa-selector">
                {MESAS.map((num) => (
                  <button
                    type="button"
                    key={num}
                    className={`mesa-btn ${
                      form.mesa === num ? "mesa-btn-active" : ""
                    }`}
                    onClick={() => handleMesaSelect(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-lenua btn-reservar">
              Reservar
            </button>
          </form>
        </div>
      </section>

      {/* Información adicional */}
      <section className="reserva-info">
        <div className="container">
          <h2>Información.</h2>
          <p>
            Si no encuentras disponibilidad en el horario deseado,
            contáctanos por WhatsApp y con gusto verificaremos si es
            posible asignarte una mesa.
          </p>
          <p>
            Agradecemos tu preferencia y esperamos darte la bienvenida muy
            pronto en The Lenua.
          </p>
        </div>
      </section>
    </div>
  );
}