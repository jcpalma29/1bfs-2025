import { GetAppConfig } from "./api/AppConfig";
import { ConfigData } from "./types/ConfigData";

export interface DefaulLayoutDataProps {
  config?: ConfigData;
}
const DefaulLayoutData = async (): Promise<DefaulLayoutDataProps> => {
  try {
    const config: ConfigData = await GetAppConfig();
    return Promise.resolve({ config });
  } catch (error) {
    return Promise.reject({});
  }
};

export { GetAppConfig, DefaulLayoutData };
