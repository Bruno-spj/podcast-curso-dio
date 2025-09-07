import * as http from 'http';
import { getfilterEpisodes, getListEpisodes } from './controllers/podcasts-controller';

const server = http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
  //query String
  const [baseUrl, queryString] = req.url?.split('?') ?? ['', ''];
   
  console.log(baseUrl);
  console.log(queryString);
  
  // Lista de episódios
  if (req.method === 'GET' && baseUrl === '/api/list-episodes') {
   await getListEpisodes(req, res);
  }
  // Filtra episódios pelo ID
  if( req.method === 'GET' && baseUrl === '/api/episodes') {
    await getfilterEpisodes(req, res, 1);
  }
});

const port= process.env.PORT;

server.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`);
});