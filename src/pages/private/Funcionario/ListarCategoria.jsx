import  { useState, useEffect } from "react";
import Modal from "../../../components/Modal";
import MenuFuncionario from "./MenuFuncionario";
import CredentialsUser from "../../../components/CredentialsUser";
import api from "../../../services/api";

const ListarCategoria = () => {

const [isModalOpen, setIsModalOpen] = useState(false);
const [categorias, setCategorias] = useState([]);
const [categoriaSelecionada, setCategoriaSelecionada]= useState(null);

useEffect(() =>{
api
   .get("/categoria")
   .then((response) =>{
       setCategorias(response.data.data)
   })
   .catch((error)=>{
    console.error("Erro ao buscar a lista de categorias. ", error)
   })

},[])



const openModal = (categoriaId) => {
    setCategoriaSelecionada(categoriaId);
    setIsModalOpen(true);
}

const deleteCategoria = async () => {
   try {
         
       const response = await api.delete(`/categoria/${categoriaSelecionada}`);
       alert("Categoria excluída com sucesso!");

   } catch (error) {
      console.error("Erro: " + error)
      alert(`Não foi possível a exclusão da categoria com o id ${categoriaSelecionada}`);
   } 
   setIsModalOpen(false);  // Fechando a janela de Modal
   location.href = location.href; // Redireciona para a mesma página
}

    return (   
        <div>
          
            <MenuFuncionario />
            <CredentialsUser title = "Listar Categoria"/>

        <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Nome</th>
              <th>Descrição</th>
              <th>Ações</th> {/* Nova coluna de Ações */}
            </tr>
          </thead>
          <tbody>
            
            {categorias.map((categoria) =>(

                <tr key={categoria.id}>
                <td style={{ fontSize: "13px" }}>{categoria.nome}</td>
              
                <td style={{ fontSize: "13px" }}>{categoria.descricao} </td>

                <td className="text-center fs-6" style={{ width: "100px" }}>
                  {/* Botão de Editar */}
                  <button
                    className="btn btn-sm btn-primary me-2">
                    <i className="fas fa-pencil-alt"></i>{" "}
                    {/* Ícone de editar */}
                  </button>

                  {/* Botão de Excluir */}
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={()=> openModal(categoria.id)}
                    >
                    <i className="fas fa-trash-alt"></i>{" "}
                    {/* Ícone de excluir */}
                  </button>
                </td>
              </tr>

            ))}

              
            
          </tbody>
        </table>
      </div>

      <div className="text-end mt-3">
        <a href="/pizzaria/funcionario/categoria/novo"
           className="btn btn-success"
        >
          <i className="fas fa-plus"></i>
          Nova Categoria
        </a>
      </div>

     <Modal 
     isOpen={isModalOpen}
     onClose={() => setIsModalOpen(false)}
     onConfirm={deleteCategoria}
     />

        </div>
    )
}

export default ListarCategoria;