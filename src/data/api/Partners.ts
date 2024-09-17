import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { Partner } from "../types/Partner";

const GetPartners = async (): Promise<Partner[]> => {
  try {
    const res = await fetchPlus(`/partner/event/${EVENT_CODE}`, {
      method: "POST",
    });
    const data: Partner[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetPartners };
