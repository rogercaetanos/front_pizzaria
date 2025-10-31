import React, {useState} from "react";
import {useParams, useNavigate} from "react-router-dom";

import MenuFuncionario from "./MenuFuncionario";
import CredentialsUser from "../../../components/CredentialsUser";
import api from "../../../services/api";
import { useEffect } from "react";

const EditarProduto = () =>{

    const [produto, setProduto] = useState({
        nome: "",
        descricao: "",
        precoVenda: 0
    });

    const [categoriaId, setCategoriaId] = useState("");
    const [categorias, setCategorias] = useState([]);

 
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        api
           .get(`/produto/${id}`)
           .then((response) => {
             const dados = response.data.data;
             setProduto(dados);
             // Carregando o select com a categoria atual
            if(dados?.categoria?.id){
                setCategoriaId(dados.categoria.id)
            }
           })
           .catch((error) => {
            console.error(`Erro ao buscar o produto selecionado. ${error}`);
           });
       
           api
           .get(`/categoria`)
           .then((response) => {
             const dados = response.data.data;
             setCategorias(dados);
           })
           .catch((error) => {
            console.error(`Erro ao buscar a lista de categorias. ${error}`);
           });

    },[]);


    const atualizarProduto = async (e) => {
        e.preventDefault();  // Cancela o reload da página       
        try {
            const response = await api.put(`/produto/${produto.id}`, produto, { 
                headers: {
                    "Content-Type" : "application/json",
                }
            });
            alert(`${response.data.data.nome} atualizado com sucesso!`);
            navigate("/pizzaria/funcionario/produto")
        } catch (error) {
           console.error("Não foi possível atualizar o produto ", error); 
        }
    }
   
    const handleChange = (e) =>{
       // setProduto({ ...produto, [e.target.name]: e.target.value });

       const {name, value} = e.target;
       const parsedValue = name === "codStatus" ? value === "true" : value;

       setProduto((prev) =>({
          ...prev,
          [name] : parsedValue
       }))  
    }


   const handleChangeCategoria = (e) => {
       
      const novoId = e.target.value;
      setCategoriaId(novoId);

      setProduto((prev)=>({
           ...prev,
           categoriaId: novoId
           // categoria: { ...prev.categoria, id: novoId }
      }))
      
   }


    return (
        <div>
            <MenuFuncionario />
            <CredentialsUser title = "Editar Produto"/>

            <form onSubmit={atualizarProduto} className="container-fluid p-4">
                <div className="mb-3">
                    <label className="form-label">Nome:</label>
                    <input
                      type="text"
                      name="nome"
                      className="form-control"
                      value={produto.nome}
                      onChange={handleChange}
                      required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Preço:</label>
                    <input
                      type="text"
                      name="precoVenda"
                      className="form-control"
                      value={produto.precoVenda}
                      onChange={handleChange}
                      required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Descrição:</label>
                    <textarea
                      className="form-control"
                      name="descricao"
                      value={produto.descricao}
                      onChange={handleChange}
                      rows="3"
                      required
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label className="block mb-1 font-semibold">Categoria:</label>
                     <select
                     value={categoriaId}
                     onChange={handleChangeCategoria}
                     className="border p-2 w-full rounded"
                     required
                     >
                         <option value="">Selecione uma categoria</option>
                         {
                            categorias
                               .filter((cat) => cat.codStatus === true)
                               .map((cat)=>(
                                   <option key={cat.id} value={cat.id}>
                                       {cat.nome}
                                   </option>
                               ))
                         }
                     </select>

                </div>



                <div className="mb-3">
                    <h6>Ativar Desativar Produto</h6>
                   <label>
                     <input 
                     style= {{marginRight: "5px"}}
                     type="radio" 
                     name="codStatus"
                     value="true"
                     checked={produto.codStatus === true}
                     onChange={ handleChange }  
                     />
                      Ativo
                   </label>
                   <label>
                     <input 
                     style= {{marginLeft: "10px", marginRight: "5px"}}
                     type="radio" 
                     name="codStatus"
                     value="false"
                     checked={produto.codStatus === false}
                     onChange={ handleChange }  
                     />
                      Inativo
                   </label>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Atualizar Produto
                </button>

            </form>
        </div>
    )
}

export default EditarProduto;