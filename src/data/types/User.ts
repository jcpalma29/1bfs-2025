import { Photo } from "./Photo";

export interface User {
  code: string;
  avatarCode: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  photo?: Photo;
}
