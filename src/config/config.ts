/* eslint-disable @typescript-eslint/no-namespace */
export interface IProcessEnv {
  PORT?: string;
  NEXT_PUBLIC_API_URL: string;
  NEXT_PUBLIC_FILE_URL?: string;
  NEXT_PUBLIC_EVENT_CODE: string;
  NEXT_PUBLIC_ORGANIZATION_CODE: string;
  NEXT_PUBLIC_STREAMING_URL: string;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv extends IProcessEnv {}
  }
}
