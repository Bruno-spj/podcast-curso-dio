import { repoPodcasts } from "../data/podcast-repository";

export const listEpisodesService = async () => {
   const data = await repoPodcasts();
    return data;
}