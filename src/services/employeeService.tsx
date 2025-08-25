import axios from "axios";
import { Employee } from "../features/type";

const API_URL = "https://68aa1e67909a5835049baf57.mockapi.io/api//employees";

export const getEmployees = async () => {
  const response = await axios.get(API_URL);
  if (response.status !== 200) {
    throw new Error("Failed to fetch employees");
  }
  return response.data;
};

export const createEmployee = async (employee: Employee) => {
  const response = await axios.post(API_URL, employee);
  if (response.status !== 201) {
    throw new Error("Failed to create employee");
  }
  return response.data;
};

export const updateEmployee = async (id: number, employee: Employee) => {
  const response = await axios.put(`${API_URL}/${id}`, employee);
  if (response.status !== 200) {
    throw new Error("Failed to update employee");
  }
  return response.data;
};

export const deleteEmployee = async (id: number) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  if (response.status !== 200) {
    throw new Error("Failed to delete employee");
  }
  return response.data;
};
