import { useEffect, useState, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./PanelControl.css";

// Datos de ejemplo. Reemplaza esto por tu fetch/API real cuando tengas tu base de datos.
const VENTAS_MENSUALES = [
  { mes: "Ene", total: 2200 },
  { mes: "Feb", total: 3100 },
  { mes: "Mar", total: 2800 },
  { mes: "Abr", total: 1800 },
  { mes: "May", total: 3200 },
  { mes: "Jun", total: 4100 },
  { mes: "Jul", total: 0 },
  { mes: "Ago", total: 0 },
  { mes: "Sep", total: 0 },
  { mes: "Oct", total: 0 },
  { mes: "Nov", total: 0 },
  { mes: "Dic", total: 0 },
];

const PLATOS_MAS_VENDIDOS = [
  { nombre: "Lomo Saltado", cantidad: 68, color: "#c9975f" },
  { nombre: "Ceviche Mixto", cantidad: 45, color: "#7fa88b" },
  { nombre: "Filete Mignon", cantidad: 30, color: "#9a8bc4" },
  { nombre: "Spaghetti Frutti di Mare", cantidad: 22, color: "#d98f8f" },
  { nombre: "Otros", cantidad: 15, color: "#cfc3a8" },
];

const RESERVAS_POR_DIA = [
  { dia: "Lunes", cantidad: 8 },
  { dia: "Martes", cantidad: 11 },
  { dia: "Miercoles", cantidad: 9 },
  { dia: "Jueves", cantidad: 14 },
  { dia: "Viernes", cantidad: 22 },
  { dia: "Sabado", cantidad: 28 },
  { dia: "Domingo", cantidad: 19 },
];

export default function PanelControl() {
  const [fechaActual, setFechaActual] = useState("");

  useEffect(() => {
    const hoy = new Date();
    setFechaActual(
      hoy.toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  const [resumen] = useState({
    reservas: 15,
    mesasOcupadas: 8,
    mesasLibres: 12,
  });

  const maxVenta = Math.max(...VENTAS_MENSUALES.map((v) => v.total), 1);
  const maxReservasDia = Math.max(
    ...RESERVAS_POR_DIA.map((d) => d.cantidad),
    1
  );

  const totalPlatos = useMemo(
    () => PLATOS_MAS_VENDIDOS.reduce((acc, p) => acc + p.cantidad, 0),
    []
  );

  // Genera el gradiente cónico para la dona a partir de los porcentajes
  const donutGradient = useMemo(() => {
    let acumulado = 0;
    const partes = PLATOS_MAS_VENDIDOS.map((p) => {
      const inicio = (acumulado / totalPlatos) * 360;
      acumulado += p.cantidad;
      const fin = (acumulado / totalPlatos) * 360;
      return `${p.color} ${inicio}deg ${fin}deg`;
    });
    return `conic-gradient(${partes.join(", ")})`;
  }, [totalPlatos]);

  return (
    <>
      <AdminNavbar />

      <div className="panel">
        {/* HEADER */}
        <div className="header">
          <div>
            <h1>Panel de Administración</h1>
            <p>Gestión general del restaurante</p>
          </div>

          <div className="fecha">{fechaActual}</div>
        </div>

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <span className="card-icon icon-azul">📅</span>
            <h4>Reservas</h4>
            <strong>{resumen.reservas}</strong>
          </div>

          <div className="card">
            <span className="card-icon icon-morado">🍽️</span>
            <h4>Ocupadas</h4>
            <strong>{resumen.mesasOcupadas}</strong>
          </div>

          <div className="card">
            <span className="card-icon icon-marron">🪑</span>
            <h4>Libres</h4>
            <strong>{resumen.mesasLibres}</strong>
          </div>
        </div>

        {/* GRAFICO DE VENTAS */}
        <div className="section-title">Ventas del Mes</div>

        <div className="chart">
          {VENTAS_MENSUALES.map((v) => (
            <div key={v.mes} className="bar-container">
              <div
                className="bar"
                style={{ height: `${(v.total / maxVenta) * 220}px` }}
              />
              <span>{v.mes}</span>
            </div>
          ))}
        </div>

        {/* DOS GRAFICOS NUEVOS */}
        <div className="charts-row">
          {/* DONA: PLATO MAS VENDIDO */}
          <div className="chart-block">
            <div className="section-title">Platos Más Vendidos</div>
            <div className="donut-card">
              <div className="donut-wrapper">
                <div
                  className="donut"
                  style={{ backgroundImage: donutGradient }}
                >
                  <div className="donut-center">
                    <strong>{PLATOS_MAS_VENDIDOS[0].cantidad}</strong>
                    <span>{PLATOS_MAS_VENDIDOS[0].nombre}</span>
                  </div>
                </div>
              </div>

              <ul className="donut-legend">
                {PLATOS_MAS_VENDIDOS.map((p) => (
                  <li key={p.nombre}>
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="legend-nombre">{p.nombre}</span>
                    <span className="legend-cantidad">
                      {Math.round((p.cantidad / totalPlatos) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* BARRAS HORIZONTALES: RESERVAS POR DIA */}
          <div className="chart-block">
            <div className="section-title">Reservas por Día de la Semana</div>
            <div className="hbar-card">
              {RESERVAS_POR_DIA.map((d) => (
                <div key={d.dia} className="hbar-row">
                  <span className="hbar-label">{d.dia}</span>
                  <div className="hbar-track">
                    <div
                      className="hbar-fill"
                      style={{
                        width: `${(d.cantidad / maxReservasDia) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="hbar-valor">{d.cantidad}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AdminFooter />
    </>
  );
}
