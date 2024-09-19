import { Photo } from "./Photo";

export interface Speaker {
  code: string;
  firstName: string;
  lastName: string;
  bio: string;
  email: string;
  order: number;
  tags: string;
  isFeatured: boolean;
  photo?: Photo;
}
