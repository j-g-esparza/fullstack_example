import axios from "axios";
import { apiUrl } from "../environment/apiUrl";

export const getTodos = async() => {
    const response = await axios.get(`${apiUrl}/api/todos`);
    return response.data;
}
export const createTodo = async(todo) => {
    const response = await axios.post(`${apiUrl}/api/todos`, todo);
    return response.data;
}