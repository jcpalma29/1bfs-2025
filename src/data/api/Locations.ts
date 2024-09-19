import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { Location } from "../types/Location";

const GetLocations = async (): Promise<Location[]> => {
  try {
    const res = await fetchPlus(`/location/event/${EVENT_CODE}`, {
      method: "POST",
      body: JSON.stringify({ filters: { isFeatured: true } }),
    });

    const data: Location[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetLocations };
