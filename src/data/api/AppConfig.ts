import fetchPlus from "../middleware/FetchPlus";
import { ConfigModel } from "../types/ConfigModel";
import { ConfigData } from "../types/ConfigData";

const GetAppConfig = async (): Promise<ConfigData> => {
  try {
    const res = await fetchPlus(`/config-group/app`);
    const data: ConfigModel[] = await res.json();

    let _configData: ConfigData = {};
    data.forEach((obj) => (_configData = { ..._configData, ...obj.data }));

    return Promise.resolve(_configData);
  } catch (error) {
    return Promise.reject({});
  }
};

export { GetAppConfig };
