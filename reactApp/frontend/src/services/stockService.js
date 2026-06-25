import axios from "axios";

const apiLink = "http://127.0.0.1:8000";

export const getStock = async (ticker) => {
    const response = await axios.get(`${apiLink}/stock/${ticker}`);
    return response.data;
};