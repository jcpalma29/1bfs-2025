import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { AboutUsModel } from "../types/AboutUs";


const GetAboutUs = async (): Promise<AboutUsModel | null> => {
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
    let _aboutUsData: AboutUsModel = {};
    _aboutUsData = data?.ABOUTUS;
    if (_aboutUsData) {
      return Promise.resolve(_aboutUsData);
    }
    return null
  } catch (error) {
    console.log("error", error);
    return Promise.reject([]);
  }
};

export { GetAboutUs };
