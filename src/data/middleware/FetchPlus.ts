import { API_URL, ORGANIZATION_CODE } from "@/config/env";

const fetchPlus = (url: string, options?: any): Promise<Response> => {
  const reqHeaders = new Headers();
  reqHeaders.set("x-organization", ORGANIZATION_CODE);
  reqHeaders.set("Content-Type", "application/json");
  if (options?.headers && typeof options?.headers === "object") {
    for (const [key, value] of Object.entries(options?.headers))
      if (value && typeof value === "string") reqHeaders.set(key, value);
  }

  const parseURL = `${API_URL}${url}`;
  const parseOptions = { ...options, headers: reqHeaders };
  return fetch(parseURL, parseOptions);
};

export default fetchPlus;
