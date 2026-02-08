// Tiene que representar al DTO ApiResponse del backend de C#
export interface ApiResponse<T>{
    success: boolean;
    data: T;
    message: string;
}