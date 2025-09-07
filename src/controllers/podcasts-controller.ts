import { IncomingMessage, ServerResponse } from 'http';
import { listEpisodesService } from '../services/list-episodes-services';
import { filterEpisodesService } from '../services/filter-episodes-services';

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {

  const content = await listEpisodesService();
  
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(content));
};

export const getfilterEpisodes = async (req: IncomingMessage, res: ServerResponse, id: number) => {
  //query String
  const queryString = req.url?.split('?p=')[1] ?? '';
  const episodeId = Number(queryString);

  const content = await filterEpisodesService(episodeId);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(content));
}