import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { Speaker } from "../types/Speaker";

const GetSpeakers = async (): Promise<Speaker[]> => {
  try {
    const res = await fetchPlus(`/speaker-group/event/${EVENT_CODE}`, {
      method: "POST",
      body: JSON.stringify({ filters: { isFeatured: true } }),
    });
    const data: Speaker[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetSpeakers };
