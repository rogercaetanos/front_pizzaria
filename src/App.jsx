import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import './App.css'
import ListarProduto from './pages/private/Funcionario/ListarProduto'
import HomeFuncionario from "./pages/private/Funcionario/HomeFuncionario";
import NovoProduto from "./pages/private/Funcionario/NovoProduto";
import ListarCategoria from "./pages/private/Funcionario/ListarCategoria";
import NovaCategoria from "./pages/private/Funcionario/NovaCategoria";
import EditarProduto from "./pages/private/Funcionario/EditarProduto";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import Unauthorized from "./pages/public/Unauthorized";
import FuncionarioRoute from "./FuncionarioRoute";

function App() {
 
  return (
    <>
      <div className="container">
         <Router>
          <Routes>
            <Route exact path="/" element={<Login />} />
            <Route path="/pizzaria/login" element={<Login />} />
            <Route path="/pizzaria/register" element={<Register />} />
            <Route path="/pizzaria/unauthorized" element={<Unauthorized />} />
            <Route 
               path="/pizzaria/funcionario/home"
               element ={
                  <FuncionarioRoute>
                      <HomeFuncionario/>
                  </FuncionarioRoute>
               }
            />
            <Route path="/pizzaria/funcionario/produto" element={<ListarProduto/>} />
            <Route path="/pizzaria/funcionario/produto/novo" element={<NovoProduto/>} />
            <Route path="/pizzaria/funcionario/produto/editar/:id" element={<EditarProduto/>} />
            <Route path="/pizzaria/funcionario/categoria" element={<ListarCategoria/>} />
            <Route path="/pizzaria/funcionario/categoria/novo" element={<NovaCategoria/>} />
          </Routes>
         </Router>

      </div>   
    </>
  )
}

export default App
