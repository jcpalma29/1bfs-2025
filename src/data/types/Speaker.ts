import { Photo } from "./Photo";

export interface Speaker {
  code?: string;
  firstName: string;
  lastName?: string;
  designation?: string;
  bio?: string;
  email?: string;
  order?: number;
  tags?: string;
  isFeatured?: boolean;
  followers?: string;
  photo?: Photo;
}
