import { repoPodcasts } from "../data/podcast-repository";

export const filterEpisodesService = async (id: number) => {
  const data = await repoPodcasts(id);

  return data;
}