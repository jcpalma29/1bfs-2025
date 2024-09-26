import { FileModel } from "./FileModel";

export interface AuthModel {
  user: UserModel;
  token: string;
}

export interface UserModel {
  code: string;
  avatarCode: string;
  photo?: FileModel;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export interface SignUpCreateParams {
    email: string
    firstName: string
    lastName: string
}