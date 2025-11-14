import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";

const Login = () => {
  const [error, setError] = useState(false);
  const [msgError, setMsgError] = useState("");
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      const response = await api.post("/auth/authenticate", {
        email,
        password
      });


      const payload = getPayloadFromToken(response.data.access_token);
      const idUsuario = payload.id;
      const emailUsuario = payload.sub;
      const tipoUsuario = payload.role;

      // Gravando os dados do usuário na sessão
      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("idUsuario", idUsuario);
      localStorage.setItem("emailUsuario", emailUsuario);
      localStorage.setItem("tipoUsuario", tipoUsuario);
      
      if(tipoUsuario === "FUNCIONARIO") {
               navigate("/pizzaria/funcionario/home");
      }else if(tipoUsuario === "ADMIN") {
           alert ("Site em Construção");
      }
     

    } catch (error) {
      setError(true);
      if(error.response.status === 400){
        setMsgError(error.response.data.messages[0])
      }else if(error.response.status === 500){
        setMsgError("Erro interno do servidor")
      } else {
        console.log(error)
      }
    }
  };

  function getPayloadFromToken(token) {
    if (!token) return null;

    var base64Url = token.split(".")[1];
    var base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    var jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );

    return JSON.parse(jsonPayload);
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              onFocus={() => setError(false)}
              placeholder="Digite seu email"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Senha
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              onFocus={() => setError(false)}
              placeholder="Digite sua senha"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Entrar
          </button>
          {error && (
            <div className="alert alert-danger mt-3" role="alert">
              {msgError}
            </div>
          )}
        </form>
        <div className="mt-3 text-center">
          <a href="/pizzaria/register" className="text-decoration-none">
            Não tem uma conta? Cadastre-se
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;


