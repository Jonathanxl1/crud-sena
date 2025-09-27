export interface LoginRequestDto {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginResponseDto {
  user: UserDto;
}

export interface RegisterRequestDto {
  name: string;
  email: string;
  password: string;
}

export type RegisterResponseDto = LoginResponseDto;

export interface UserDto {
  id: string;
  name: string;
  email: string;
}

export interface AuthSessionDto {
  token: string;
  user: UserDto;
  createdAt: string;
}

export interface AuthErrorResponse {
  message: string;
}
