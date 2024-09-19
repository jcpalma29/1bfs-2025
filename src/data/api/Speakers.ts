import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { SpeakerGroup } from "../types/SpeakerGroup";

const GetSpeakers = async (): Promise<SpeakerGroup[]> => {
  try {
    const res = await fetchPlus(`/speaker-group/event/${EVENT_CODE}`, {
      method: "POST",
      body: JSON.stringify({ filters: { isFeatured: true } }),
    });
    const data: SpeakerGroup[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetSpeakers };
