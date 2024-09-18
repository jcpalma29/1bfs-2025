import { API_URL, ORGANIZATION_CODE } from "@/config/env";

const fetchPlus = (url: string, options?: any): Promise<Response> => {
  const parseURL = `${API_URL}${url}`;
  const parseOptions = {
    ...options,
    ...{
      headers: {
        "x-organization": ORGANIZATION_CODE,
        "Content-Type": "application/json",
      },
    },
  };
  return fetch(parseURL, parseOptions);
};

export default fetchPlus;
