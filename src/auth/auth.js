import { jwtDecode } from "jwt-decode";

// Retorna o tipo de Usuário (Admin, Funcionario, Cliente)'
export function getUserRole() {

    try {
        const token = localStorage.getItem("token");
        if (!token) return null;
        const { role } = jwtDecode(token);
        return role || null;
    } catch (error) {
        console.error("Erro ao decodificar o token:", error);
        return null;
    }
}


// Verificando se o usuário está autenticado e se o token não está "vencido"

export function isAuthenticated() {
    const token = localStorage.getItem("token");
    if (!token) return false;
    try {
     const decoded = jwtDecode(token);
     return !!decoded.exp && decoded.exp * 1000 > Date.now(); 
    } catch (error) {
        console.error("Token inválido: ", error);
        return false;
    }
}
