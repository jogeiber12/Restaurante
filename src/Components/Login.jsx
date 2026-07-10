import React from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const iniciarSesion = (e) => {
    e.preventDefault();

    // Más adelante aquí validarás el usuario y contraseña
    navigate("/panel");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <img
          src="/img/Logo.png"
          alt="Logo"
          className="logo"
        />

        <h2>Bienvenido</h2>

        <p className="subtitulo">
          Inicia sesión para administrar el restaurante.
        </p>

        <form onSubmit={iniciarSesion}>

          <div className="input-group">
            <label>Usuario</label>
            <input
              type="text"
              placeholder="Ingrese su usuario"
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="Ingrese su contraseña"
            />
          </div>

          <button type="submit" className="btn-login">
            Iniciar Sesión
          </button>

        </form>

        <div className="login-links">

          <a href="#">¿Olvidaste tu contraseña?</a>

          <Link to="/">
            ← Volver al Inicio
          </Link>

        </div>

      </div>

    </div>
  );
}