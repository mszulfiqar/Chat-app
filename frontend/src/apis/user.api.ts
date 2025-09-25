import { api } from "./index.api";

// creating the user
export const createUser = async (data:any) => {
    const response = await api.post("create-user",data);
    return response.data;
}