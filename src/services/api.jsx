import axios from "axios";


const api = axios.create({
   baseURL:"http://172.19.0.49/pizzariaoficial/api/v1",
   timeout: 10000,                                          // Tempo máximo de resposta (10 segundos)
});

export default api;