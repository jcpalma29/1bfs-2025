import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { PageModel } from "../types/Pages";

const GetAboutUs = async (): Promise<PageModel | null> => {
  try {
    const filters = {
      event: EVENT_CODE,
      type: ["ABOUTUS"],
    };
    const res = await fetchPlus(`/page/list`, {
      method: "POST",
      body: JSON.stringify({ filters }),
    });
    const data = await res.json();
    return Promise.resolve(data?.ABOUTUS || null);
  } catch (error) {
    return Promise.reject(null);
  }
};

export { GetAboutUs };
