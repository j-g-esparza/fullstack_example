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
export const updateTodo = async(id, updatedTodo) => {
    const response = await axios.put(`${apiUrl}/api/todos/${id}`, updatedTodo);
    return response.data;
}
export const deleteTodo = async(id) => {
    const response = await axios.delete(`${apiUrl}/api/todos/${id}`);
    return response.data;
}
export const clearTodos = async() => {
    const response = await axios.delete(`${apiUrl}/api/clear-todos`);
    return response.data;
}