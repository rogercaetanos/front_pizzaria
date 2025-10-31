import React, {useState, useEffect} from "react";

import MenuFuncionario from "./MenuFuncionario";
import CredentialsUser from "../../../components/CredentialsUser";
import api from "../../../services/api";

const NovoProduto = () =>{

    const [nome, setNome] = useState("");
    const [precoVenda, setPrecoVenda] = useState("");
    const [descricao, setDescricao] = useState("");
    const [categorias, setCategorias] = useState([]);
    const [categoriaId, setCategoriaId] = useState("");

   useEffect(() => {
      api
      .get("/categoria")
      .then((response)=>{
        setCategorias(response.data.data)
      })
      .catch((error)=>{
        console.error(`Erro ao buscar a lista de categorias. ${error}`)
      })
   },[]);

    const enviarProduto = async (e) => {
        e.preventDefault();  // Cancela o reload da página
        
        const produto = {
            nome: nome,
            precoVenda: parseFloat(precoVenda),
            tipo: "Brotinho",
            descricao: descricao,
            categoriaId: categoriaId
        }
       
        try {
            const response = await api.post("/produto", produto, { 
                headers: {
                    "Content-Type" : "application/json",
                }
            });
            alert(response.data.data.nome + " cadastrada com sucesso");
        } catch (error) {
           console.error("Não foi possível salvar o produto ", error); 
        }
        // Limpando os campos
        setNome("");
        setPrecoVenda("");
        setDescricao("");
    }

    const handleChange = (e) => {
        // alert(e.target.value)
        setCategoriaId(e.target.value)
    }
   
    return (
        <div>
            <MenuFuncionario />
            <CredentialsUser title = "Novo Produto"/>

            <form onSubmit={enviarProduto} className="container-fluid p-4">
                <div className="mb-3">
                    <label className="form-label">Nome:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Preço:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={precoVenda}
                      onChange={(e) => setPrecoVenda(e.target.value)}
                      required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Descrição:</label>
                    <textarea
                      className="form-control"
                      value={descricao}
                      onChange={(e) => setDescricao(e.target.value)}
                      rows="3"
                      required
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label className="block mb-1 font-semibold">Categoria:</label>
                     <select
                     value={categoriaId}
                     onChange={handleChange}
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



                <button type="submit" className="btn btn-primary w-100">
                    Adicionar Produto
                </button>

            </form>
        </div>
    )
}

export default NovoProduto;