export interface AuthModel {
  user: UserModel;
  token: string;
}

export interface UserModel {
  code: string;
}

export interface SignUpCreateParams {
    email: string
    firstName: string
    lastName: string
}