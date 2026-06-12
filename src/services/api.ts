import axios from "axios";
import { BASE_URL, token } from "../appConfig";
const headers = {
  Authorization: `Bearer ${token}`,
};

export async function getData(endpoint: string) {
  try {
    const data = await axios.get(BASE_URL + endpoint, { headers });

    return data.data;
  } catch (error) {
    console.error(`Error fetching data from ${endpoint}: `, error);
  }
}
export async function createData<T>(endpoint: string, newData: T){
 try {
    const data = await axios.post(BASE_URL + endpoint, newData, { headers });
    return data.data
 } catch (error) {
    console.error(`Error creating data on ${endpoint}:`, error)
 }
}
