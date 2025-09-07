import { Podcast } from '../models/models-podcast';
import fs from 'fs';
import path from 'path';


const pathData = path.join(__dirname, '../data/podcasts.json');

export const repoPodcasts = async (id?: number): Promise<Podcast[]> => {
  const data = fs.readFileSync(pathData, 'utf-8');
  let jsonFile = JSON.parse(data);

  if(id) {
    jsonFile = jsonFile.filter((podcast: Podcast) => podcast.id === id);
  } 

  return jsonFile;
}
