import React, { useState, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Mesas.css";

// Datos de ejemplo. Reemplaza esto por tu fetch/API real cuando tengas tu base de datos.
const MESAS_INICIALES = [
  { id: 1, numero: "01", zona: "Terraza", capacidad: 4, estado: "Libre" },
  { id: 2, numero: "02", zona: "Terraza", capacidad: 4, estado: "Ocupada" },
  { id: 3, numero: "03", zona: "Terraza", capacidad: 4, estado: "Libre" },
  { id: 4, numero: "04", zona: "Terraza", capacidad: 4, estado: "Libre" },
  { id: 5, numero: "05", zona: "Terraza", capacidad: 4, estado: "Libre" },
  { id: 6, numero: "06", zona: "Terraza", capacidad: 4, estado: "Reserva" },
  { id: 7, numero: "07", zona: "Terraza", capacidad: 6, estado: "Libre" },
  { id: 8, numero: "08", zona: "Terraza", capacidad: 2, estado: "Ocupada" },
  { id: 9, numero: "01", zona: "Salon Principal", capacidad: 6, estado: "Libre" },
  { id: 10, numero: "02", zona: "Salon Principal", capacidad: 4, estado: "Ocupada" },
  { id: 11, numero: "03", zona: "Salon Principal", capacidad: 8, estado: "Libre" },
  { id: 12, numero: "04", zona: "Salon Principal", capacidad: 4, estado: "Reserva" },
  { id: 13, numero: "01", zona: "Bar", capacidad: 2, estado: "Libre" },
  { id: 14, numero: "02", zona: "Bar", capacidad: 2, estado: "Ocupada" },
  { id: 15, numero: "03", zona: "Bar", capacidad: 2, estado: "Libre" },
];

const ZONAS = ["Terraza", "Salon Principal", "Bar"];

const ESTADO_CLASS = {
  Libre: "estado-libre",
  Ocupada: "estado-ocupada",
  Reserva: "estado-reserva",
};

// Cantidad de mesas que se muestran por página
const MESAS_POR_PAGINA = 6;

export default function Mesas() {
  const [mesas] = useState(MESAS_INICIALES);
  const [zona, setZona] = useState(ZONAS[0]);
  const [pagina, setPagina] = useState(1);

  const mesasZona = useMemo(
    () => mesas.filter((m) => m.zona === zona),
    [mesas, zona]
  );

  const totalPaginas = Math.max(
    1,
    Math.ceil(mesasZona.length / MESAS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);

  const mesasPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * MESAS_POR_PAGINA;
    return mesasZona.slice(inicio, inicio + MESAS_POR_PAGINA);
  }, [mesasZona, paginaActual]);

  const handleZonaChange = (valor) => {
    setZona(valor);
    setPagina(1);
  };

  const handleAgregarMesa = () => {
    alert("Abrir formulario de nueva mesa");
  };

  const handleVer = (mesa) => {
    alert(`Ver detalle de Mesa ${mesa.numero}`);
  };

  const handleEditar = (mesa) => {
    alert(`Editar Mesa ${mesa.numero}`);
  };

  const handleEliminar = (mesa) => {
    alert(`Eliminar Mesa ${mesa.numero}`);
  };

  return (
    <>
      <AdminNavbar />
      <div className="mesas-page">
        <div className="mesas-container">
          <div className="mesas-top-row">
            <div className="mesas-zona-group">
              <label className="mesas-zona-label">Zona:</label>
              <select
                value={zona}
                onChange={(e) => handleZonaChange(e.target.value)}
                className="mesas-zona-select"
              >
                {ZONAS.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>

            <button className="mesas-btn-primary" onClick={handleAgregarMesa}>
              + Agregar mesa
            </button>
          </div>

          <h3 className="mesas-zona-titulo">{zona}</h3>

          <div className="mesas-grid">
            {mesasPagina.map((m) => (
              <div key={m.id} className="mesa-card">
                <div className="mesa-card-header">Mesa {m.numero}</div>
                <div className="mesa-card-body">
                  <p>Capacidad: {m.capacidad}</p>
                  <span className={`mesa-card-estado ${ESTADO_CLASS[m.estado]}`}>
                    {m.estado}
                  </span>
                </div>
                <div className="mesa-card-acciones">
                  <button
                    className="mesas-icon-btn"
                    title="Ver"
                    onClick={() => handleVer(m)}
                  >
                    👁️
                  </button>
                  <button
                    className="mesas-icon-btn"
                    title="Editar"
                    onClick={() => handleEditar(m)}
                  >
                    ✏️
                  </button>
                  <button
                    className="mesas-icon-btn"
                    title="Eliminar"
                    onClick={() => handleEliminar(m)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
            {mesasPagina.length === 0 && (
              <p className="mesas-vacio">No hay mesas en esta zona.</p>
            )}
          </div>

          <div className="mesas-pagination">
            <span>
              Página {paginaActual} de {totalPaginas} ({mesasZona.length}{" "}
              mesas)
            </span>
            <div className="mesas-pagination-btns">
              <button
                className="mesas-page-arrow"
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={paginaActual === 1}
              >
                &lt;
              </button>

              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    className={`mesas-page-number ${
                      paginaActual === num ? "active" : ""
                    }`}
                    onClick={() => setPagina(num)}
                  >
                    {num}
                  </button>
                )
              )}

              <button
                className="mesas-page-arrow"
                onClick={() =>
                  setPagina((p) => Math.min(totalPaginas, p + 1))
                }
                disabled={paginaActual === totalPaginas}
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
      <AdminFooter />
    </>
  );
}
