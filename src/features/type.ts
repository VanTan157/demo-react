export interface Employee {
  id: number;
  name: string;
  dateOfBirth: string;
  gender: Gender;
  email: string;
  address: string;
}

export type Gender = "male" | "female";

export type TypeForm = "add" | "edit";
