
import { useEffect } from "react";
import {Link, useNavigate} from "react-router-dom";

import api from "../../services/api";



const Unauthorized = () => {

    const navigate = useNavigate();

  useEffect(() => {
     api.post("/auth/logout", 
     { },{
        headers: {
           Authorization: `Bearer ${localStorage.getItem("token")}`,
           "Content-Type": "application/json",
        },
     }
    );

    // Limpando a sessão do usuário
    localStorage.removeItem("token");
    localStorage.removeItem("idUsuario");
    localStorage.removeItem("emailUsuario");
    localStorage.removeItem("tipoUsuario");

    // Redirecionando para a página de login após 5 segundos
    const timer = setTimeout(() => {
      navigate("/pizzaria/login");
    }, 5000);

    return () => clearTimeout(timer);

  }, []);
  
  return (

     <div className="container text-center mt-5">
      <div className="card shadow p-4">
        <h1 className="display-4 text-danger">403</h1>
        <h2 className="mb-3">Acesso não autorizado</h2>
        <p className="text-muted mb-4">
          Você não tem permissão para acessar esta página.
        </p>
        <Link to="/" className="btn btn-primary">
          Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;