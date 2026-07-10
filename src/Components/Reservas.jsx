import React, { useState, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Reservas.css";

// Datos de ejemplo. Reemplaza esto por tu fetch/API real cuando lo tengas.
const RESERVAS_INICIALES = [
  { id: 1, cliente: "Renzo", fecha: "10/07/26", hora: "19:00", mesa: 13, personas: 5, estado: "Pendiente" },
  { id: 2, cliente: "Maria Fernandez", fecha: "10/07/26", hora: "20:30", mesa: 4, personas: 2, estado: "Confirmada" },
  { id: 3, cliente: "Jose Ramirez", fecha: "11/07/26", hora: "13:00", mesa: 7, personas: 8, estado: "Pendiente" },
  { id: 4, cliente: "Lucia Torres", fecha: "11/07/26", hora: "21:00", mesa: 2, personas: 3, estado: "Cancelada" },
  { id: 5, cliente: "Carlos Mendoza", fecha: "12/07/26", hora: "14:30", mesa: 9, personas: 4, estado: "Confirmada" },
  { id: 6, cliente: "Renzo", fecha: "10/07/26", hora: "19:00", mesa: 13, personas: 5, estado: "Pendiente" },
  { id: 7, cliente: "Andrea Salas", fecha: "12/07/26", hora: "12:00", mesa: 5, personas: 6, estado: "Confirmada" },
  { id: 8, cliente: "Diego Vargas", fecha: "13/07/26", hora: "20:00", mesa: 11, personas: 2, estado: "Pendiente" },
  { id: 9, cliente: "Sofia Castillo", fecha: "13/07/26", hora: "19:30", mesa: 8, personas: 10, estado: "Cancelada" },
  { id: 10, cliente: "Miguel Rojas", fecha: "14/07/26", hora: "13:30", mesa: 3, personas: 4, estado: "Confirmada" },
  { id: 11, cliente: "Valeria Chavez", fecha: "14/07/26", hora: "18:00", mesa: 6, personas: 2, estado: "Pendiente" },
  { id: 12, cliente: "Renzo", fecha: "15/07/26", hora: "19:00", mesa: 13, personas: 5, estado: "Confirmada" },
  { id: 13, cliente: "Pedro Alva", fecha: "15/07/26", hora: "21:30", mesa: 1, personas: 7, estado: "Pendiente" },
  { id: 14, cliente: "Gabriela Nunez", fecha: "16/07/26", hora: "12:30", mesa: 10, personas: 3, estado: "Cancelada" },
  { id: 15, cliente: "Fernando Diaz", fecha: "16/07/26", hora: "20:15", mesa: 12, personas: 6, estado: "Confirmada" },
  { id: 16, cliente: "Ana Belen", fecha: "17/07/26", hora: "13:00", mesa: 2, personas: 4, estado: "Pendiente" },
  { id: 17, cliente: "Ricardo Paz", fecha: "17/07/26", hora: "19:45", mesa: 6, personas: 2, estado: "Confirmada" },
  { id: 18, cliente: "Camila Rios", fecha: "18/07/26", hora: "20:30", mesa: 9, personas: 5, estado: "Cancelada" },
  { id: 19, cliente: "Hector Soto", fecha: "18/07/26", hora: "12:30", mesa: 4, personas: 3, estado: "Pendiente" },
  { id: 20, cliente: "Renzo", fecha: "19/07/26", hora: "19:00", mesa: 13, personas: 5, estado: "Confirmada" },
];

// Cantidad de reservas que se muestran por página
const RESERVAS_POR_PAGINA = 15;

// Clase CSS según el estado de la reserva
const ESTADO_CLASS = {
  Pendiente: "estado-pendiente",
  Confirmada: "estado-confirmada",
  Cancelada: "estado-cancelada",
};

export default function Reservas() {
  const [reservas] = useState(RESERVAS_INICIALES);
  const [buscarCliente, setBuscarCliente] = useState("");
  const [buscarEstado, setBuscarEstado] = useState("");
  const [pagina, setPagina] = useState(1);

  const totalReservas = reservas.length;
  const pendientes = reservas.filter((r) => r.estado === "Pendiente").length;
  const confirmadas = reservas.filter((r) => r.estado === "Confirmada").length;
  const canceladas = reservas.filter((r) => r.estado === "Cancelada").length;

  const reservasFiltradas = useMemo(() => {
    return reservas.filter((r) => {
      const coincideCliente = r.cliente
        .toLowerCase()
        .includes(buscarCliente.toLowerCase());
      const coincideEstado = buscarEstado
        ? r.estado === buscarEstado
        : true;
      return coincideCliente && coincideEstado;
    });
  }, [reservas, buscarCliente, buscarEstado]);

  // Total de páginas según la cantidad de resultados filtrados
  const totalPaginas = Math.max(
    1,
    Math.ceil(reservasFiltradas.length / RESERVAS_POR_PAGINA)
  );

  // Si la página actual quedó fuera de rango (p. ej. al filtrar), la corregimos
  const paginaActual = Math.min(pagina, totalPaginas);

  // Solo las reservas que corresponden a la página actual
  const reservasPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * RESERVAS_POR_PAGINA;
    return reservasFiltradas.slice(inicio, inicio + RESERVAS_POR_PAGINA);
  }, [reservasFiltradas, paginaActual]);

  const handleBuscarCliente = (valor) => {
    setBuscarCliente(valor);
    setPagina(1); // al buscar, volvemos a la página 1
  };

  const handleBuscarEstado = (valor) => {
    setBuscarEstado(valor);
    setPagina(1);
  };

  const handleNuevaReserva = () => {
    alert("Abrir formulario de nueva reserva");
  };

  return (
    <>
      <AdminNavbar />
      <div className="reservas-page">
        <div className="reservas-container">
          {/* Buscadores */}
          <div className="reservas-search-row">
            <div className="reservas-search-group">
              <label className="reservas-search-label">Cliente:</label>
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={buscarCliente}
                onChange={(e) => handleBuscarCliente(e.target.value)}
                className="reservas-search-input"
              />
            </div>
            <div className="reservas-search-group">
              <label className="reservas-search-label">Estado:</label>
              <select
                value={buscarEstado}
                onChange={(e) => handleBuscarEstado(e.target.value)}
                className="reservas-search-select"
              >
                <option value="">Todos</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Confirmada">Confirmada</option>
                <option value="Cancelada">Cancelada</option>
              </select>
            </div>
            <button
              className="reservas-nueva-btn"
              onClick={handleNuevaReserva}
            >
              + Nueva Reserva
            </button>
          </div>

          {/* Tarjetas resumen */}
          <div className="reservas-cards-row">
            <SummaryCard
              icon="🗓️"
              title="Total Reservas"
              value={totalReservas}
              subtitle="Todas las reservas"
              badgeClass="badge-total"
            />
            <SummaryCard
              icon="🕐"
              title="Pendientes"
              value={pendientes}
              subtitle="Reservas pendientes"
              badgeClass="badge-pendientes"
            />
            <SummaryCard
              icon="✅"
              title="Confirmadas"
              value={confirmadas}
              subtitle="Reservas confirmadas"
              badgeClass="badge-confirmadas"
            />
            <SummaryCard
              icon="⛔"
              title="Canceladas"
              value={canceladas}
              subtitle="Reservas canceladas"
              badgeClass="badge-canceladas"
            />
          </div>

          {/* Tabla */}
          <div className="reservas-table-wrapper">
            <table className="reservas-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Mesa</th>
                  <th>Personas</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservasPagina.map((r) => (
                  <tr key={r.id}>
                    <td>{r.cliente}</td>
                    <td>{r.fecha}</td>
                    <td>{r.hora}</td>
                    <td>{r.mesa}</td>
                    <td>{r.personas}</td>
                    <td className={ESTADO_CLASS[r.estado]}>{r.estado}</td>
                    <td>
                      <div className="reservas-acciones">
                        <button className="reservas-icon-btn" title="Ver">
                          👁️
                        </button>
                        <button className="reservas-icon-btn" title="Editar">
                          ✏️
                        </button>
                        <button className="reservas-icon-btn" title="Eliminar">
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {reservasPagina.length === 0 && (
                  <tr>
                    <td colSpan={7}>No se encontraron reservas.</td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Paginación */}
            <div className="reservas-pagination">
              <span>
                Página {paginaActual} de {totalPaginas} ({reservasFiltradas.length}{" "}
                reservas)
              </span>
              <div className="reservas-pagination-btns">
                <button
                  className="reservas-page-arrow"
                  onClick={() => setPagina((p) => Math.max(1, p - 1))}
                  disabled={paginaActual === 1}
                >
                  &lt;
                </button>

                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      className={`reservas-page-number ${
                        paginaActual === num ? "active" : ""
                      }`}
                      onClick={() => setPagina(num)}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  className="reservas-page-arrow"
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
      </div>
      <AdminFooter />
    </>
  );
}

function SummaryCard({ icon, title, value, subtitle, badgeClass }) {
  return (
    <div className="reservas-card">
      <div className="reservas-card-title">{title}</div>
      <div className={`reservas-card-badge ${badgeClass}`}>
        <span className="reservas-card-icon">{icon}</span>
        {value}
      </div>
      <div className="reservas-card-subtitle">{subtitle}</div>
    </div>
  );
}
