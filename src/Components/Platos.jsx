import React, { useState, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Platos.css";

// Datos de ejemplo. Reemplaza esto por tu fetch/API real cuando tengas tu base de datos.
const PLATOS_INICIALES = [
  { id: 1, nombre: "Filete Mignon", categoria: "Carnes", costo: 42, estado: "Disponible" },
  { id: 2, nombre: "Champagne Brut", categoria: "Vinos", costo: 5, estado: "Disponible" },
  { id: 3, nombre: "Spaghetti Frutti di Mare", categoria: "Pastas", costo: 5, estado: "Agotado" },
  { id: 4, nombre: "Lomo Saltado", categoria: "Carnes", costo: 25, estado: "Disponible" },
  { id: 5, nombre: "Ceviche Mixto", categoria: "Entradas", costo: 30, estado: "Disponible" },
  { id: 6, nombre: "Malbec Reserva", categoria: "Vinos", costo: 8, estado: "Agotado" },
  { id: 7, nombre: "Risotto de Hongos", categoria: "Pastas", costo: 22, estado: "Disponible" },
  { id: 8, nombre: "Pisco Sour", categoria: "Cocteles", costo: 12, estado: "Disponible" },
  { id: 9, nombre: "Arroz con Pollo", categoria: "Carnes", costo: 18, estado: "Disponible" },
  { id: 10, nombre: "Cerveza Artesanal", categoria: "Cervezas", costo: 6, estado: "Disponible" },
  { id: 11, nombre: "Tiradito de Pescado", categoria: "Entradas", costo: 28, estado: "Agotado" },
  { id: 12, nombre: "Ravioles de Ricotta", categoria: "Pastas", costo: 20, estado: "Disponible" },
  { id: 13, nombre: "Mojito Clasico", categoria: "Cocteles", costo: 10, estado: "Disponible" },
  { id: 14, nombre: "Chardonnay", categoria: "Vinos", costo: 7, estado: "Disponible" },
  { id: 15, nombre: "Anticucho de Corazon", categoria: "Entradas", costo: 15, estado: "Agotado" },
  { id: 13, nombre: "Mojito Clasico", categoria: "Cocteles", costo: 10, estado: "Disponible" },
  { id: 14, nombre: "Chardonnay", categoria: "Vinos", costo: 7, estado: "Disponible" },
  { id: 15, nombre: "Anticucho de Corazon", categoria: "Entradas", costo: 15, estado: "Agotado" },
];

// Cantidad de items que se muestran por página
const ITEMS_POR_PAGINA = 15;

const ESTADO_CLASS = {
  Disponible: "estado-disponible",
  Agotado: "estado-agotado",
};

export default function Platos() {
  const [items] = useState(PLATOS_INICIALES);
  const [buscar, setBuscar] = useState("");
  const [pagina, setPagina] = useState(1);

  const itemsFiltrados = useMemo(() => {
    return items.filter((p) =>
      p.nombre.toLowerCase().includes(buscar.toLowerCase())
    );
  }, [items, buscar]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(itemsFiltrados.length / ITEMS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);

  const itemsPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * ITEMS_POR_PAGINA;
    return itemsFiltrados.slice(inicio, inicio + ITEMS_POR_PAGINA);
  }, [itemsFiltrados, paginaActual]);

  const handleBuscar = (valor) => {
    setBuscar(valor);
    setPagina(1);
  };

  const handleNuevoPlato = () => {
    alert("Abrir formulario de nuevo plato");
  };

  const handleNuevaBebida = () => {
    alert("Abrir formulario de nueva bebida");
  };

  const handleVer = (item) => {
    alert(`Ver detalle de ${item.nombre}`);
  };

  const handleEditar = (item) => {
    alert(`Editar ${item.nombre}`);
  };

  const handleEliminar = (item) => {
    alert(`Eliminar ${item.nombre}`);
  };

  return (
    <>
      <AdminNavbar />
      <div className="platos-page">
        <div className="platos-container">
          <div className="platos-top-row">
            <div className="platos-search-group">
              <label className="platos-search-label">Plato/Bebida:</label>
              <input
                type="text"
                placeholder="Buscar por nombre..."
                value={buscar}
                onChange={(e) => handleBuscar(e.target.value)}
                className="platos-search-input"
              />
            </div>

            <div className="platos-top-buttons">
              <button className="platos-btn-primary" onClick={handleNuevoPlato}>
                + Nuevo Plato
              </button>
              <button className="platos-btn-primary" onClick={handleNuevaBebida}>
                + Nueva Bebida
              </button>
            </div>
          </div>

          <div className="platos-table-wrapper">
            <table className="platos-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Categoria</th>
                  <th>Costo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {itemsPagina.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nombre}</td>
                    <td>{item.categoria}</td>
                    <td>{item.costo}</td>
                    <td className={ESTADO_CLASS[item.estado]}>{item.estado}</td>
                    <td>
                      <div className="platos-acciones">
                        <button
                          className="platos-icon-btn"
                          title="Ver"
                          onClick={() => handleVer(item)}
                        >
                          👁️
                        </button>
                        <button
                          className="platos-icon-btn"
                          title="Editar"
                          onClick={() => handleEditar(item)}
                        >
                          ✏️
                        </button>
                        <button
                          className="platos-icon-btn"
                          title="Eliminar"
                          onClick={() => handleEliminar(item)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {itemsPagina.length === 0 && (
                  <tr>
                    <td colSpan={5}>No se encontraron resultados.</td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="platos-pagination">
              <span>
                Página {paginaActual} de {totalPaginas} ({itemsFiltrados.length}{" "}
                resultados)
              </span>
              <div className="platos-pagination-btns">
                <button
                  className="platos-page-arrow"
                  onClick={() => setPagina((p) => Math.max(1, p - 1))}
                  disabled={paginaActual === 1}
                >
                  &lt;
                </button>

                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      className={`platos-page-number ${
                        paginaActual === num ? "active" : ""
                      }`}
                      onClick={() => setPagina(num)}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  className="platos-page-arrow"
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
