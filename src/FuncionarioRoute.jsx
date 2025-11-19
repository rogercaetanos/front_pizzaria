import { Navigate } from "react-router-dom";

import { isAuthenticated, getUserRole } from "./auth/auth"; 




const FuncionarioRoute = ({ children }) => {
  
if(!isAuthenticated()){
    return <Navigate to="/pizzaria/logout" />
}

const tipoUsuario = getUserRole();

// se tipoUsuario é igual a FUNCIONARIO navegar para página (children) caso contrário ir para unauthorized
 return tipoUsuario === "FUNCIONARIO" ? children : <Navigate to="/pizzaria/unauthorized" />;

};

export default FuncionarioRoute;
