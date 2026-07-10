import React, { useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Reporte.css";

// Datos de ejemplo. Reemplaza esto por tu fetch/API real cuando tengas tu base de datos.
const REPORTE_INICIAL = {
  totalReservas: 185,
  confirmadas: 162,
  canceladas: 18,
  pendientes: 5,
  platoMasSolicitado: { nombre: "Lomo Saltado", cantidad: 68 },
  mesaMasUtilizada: { numero: "05", totalReservas: 34, zona: "Interior" },
  horarioMasSolicitado: { rango: "12:00 PM - 01:00 PM", cantidad: 49 },
  clienteConMasReservas: "Carlos Perez",
  promedioPersonasPorReserva: 4,
  tiempoPromedioPermanencia: "1 h 45 min",
};

export default function Reporte() {
  const [desde, setDesde] = useState("2026-06-01");
  const [hasta, setHasta] = useState("2026-06-01");
  const [reporte] = useState(REPORTE_INICIAL);

  const handleExportar = () => {
    // Aquí luego puedes generar un PDF/Excel real con los datos del reporte.
    alert("Exportando reporte...");
  };

  return (
    <>
      <AdminNavbar />
      <div className="reporte-page">
        <div className="reporte-container">
          {/* Filtro de fechas */}
          <div className="reporte-fechas-row">
            <div className="reporte-fecha-group">
              <label className="reporte-fecha-label">Desde:</label>
              <input
                type="date"
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                className="reporte-fecha-input"
              />
            </div>
            <div className="reporte-fecha-group">
              <label className="reporte-fecha-label">Hasta:</label>
              <input
                type="date"
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                className="reporte-fecha-input"
              />
            </div>
          </div>

          {/* Resumen general */}
          <section className="reporte-section">
            <h3 className="reporte-section-title">Resumen General</h3>
            <div className="reporte-stats-grid">
              <StatCard label="Total de reservas" value={reporte.totalReservas} />
              <StatCard
                label="Reservas confirmadas"
                value={reporte.confirmadas}
                variant="confirmada"
              />
              <StatCard
                label="Reservas canceladas"
                value={reporte.canceladas}
                variant="cancelada"
              />
              <StatCard
                label="Reservas pendientes"
                value={reporte.pendientes}
                variant="pendiente"
              />
            </div>
          </section>

          {/* Plato y mesa */}
          <div className="reporte-two-col">
            <section className="reporte-section">
              <h3 className="reporte-section-title">Plato Más Solicitado</h3>
              <div className="reporte-info-card">
                <p className="reporte-info-nombre">
                  {reporte.platoMasSolicitado.nombre}
                </p>
                <p className="reporte-info-detalle">
                  Cantidad de pedidos: {reporte.platoMasSolicitado.cantidad}
                </p>
              </div>
            </section>

            <section className="reporte-section">
              <h3 className="reporte-section-title">Mesa Más Utilizada</h3>
              <div className="reporte-info-card">
                <p className="reporte-info-nombre">
                  Mesa N° {reporte.mesaMasUtilizada.numero}
                </p>
                <p className="reporte-info-detalle">
                  Total de reservas: {reporte.mesaMasUtilizada.totalReservas}
                </p>
                <p className="reporte-info-detalle">
                  Zona: {reporte.mesaMasUtilizada.zona}
                </p>
              </div>
            </section>
          </div>

          {/* Horario más solicitado */}
          <section className="reporte-section">
            <h3 className="reporte-section-title">Horario Más Solicitado</h3>
            <div className="reporte-info-card reporte-info-centrado">
              <p className="reporte-info-nombre">
                {reporte.horarioMasSolicitado.rango}
              </p>
              <p className="reporte-info-detalle">
                Cantidad de reservas: {reporte.horarioMasSolicitado.cantidad}
              </p>
            </div>
          </section>

          {/* Estadísticas adicionales */}
          <section className="reporte-section">
            <h3 className="reporte-section-title">Estadísticas Adicionales</h3>
            <ul className="reporte-lista">
              <li>
                Cliente con más reservas:{" "}
                <strong>{reporte.clienteConMasReservas}</strong>
              </li>
              <li>
                Promedio de personas por reserva:{" "}
                <strong>{reporte.promedioPersonasPorReserva}</strong>
              </li>
              <li>
                Tiempo promedio de permanencia:{" "}
                <strong>{reporte.tiempoPromedioPermanencia}</strong>
              </li>
            </ul>
          </section>

          <div className="reporte-exportar-row">
            <button className="reporte-btn-exportar" onClick={handleExportar}>
              Exportar
            </button>
          </div>
        </div>
      </div>
      <AdminFooter />
    </>
  );
}

function StatCard({ label, value, variant }) {
  return (
    <div className={`reporte-stat-card ${variant ? `variant-${variant}` : ""}`}>
      <span className="reporte-stat-value">{value}</span>
      <span className="reporte-stat-label">{label}</span>
    </div>
  );
}
