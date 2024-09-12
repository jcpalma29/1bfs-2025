const API_URL = process.env.NEXT_PUBLIC_API_URL;
const PUBLIC_FILE_URL = process.env.NEXT_PUBLIC_FILE_URL || "";
const EVENT_CODE = process.env.NEXT_EVENT_CODE;
const PUBLIC_STREAMING_URL = process.env.NEXT_PUBLIC_STREAMING_VIDEO;

if (!API_URL) {
  throw new Error("Undefined NEXT_PUBLIC_API_URL");
}

export { API_URL, PUBLIC_FILE_URL, EVENT_CODE, PUBLIC_STREAMING_URL };
