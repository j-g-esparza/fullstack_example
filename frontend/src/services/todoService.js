import axios from "axios";
import { apiUrl } from "../environment/apiUrl";

export const getTodos = async() => {
    const response = await axios.get(`${apiUrl}/todos`);
    return response.data;
}
