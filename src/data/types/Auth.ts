export interface AuthModel {
  user: UserModel;
  token: string;
}

export interface UserModel {
  code: string;
}