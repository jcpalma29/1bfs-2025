import { Speaker } from "./Speaker";

export interface SpeakerGroup {
  code?: string;
  name: string;
  slug?: string;
  cmsSpeakers?: Speaker[];
}
