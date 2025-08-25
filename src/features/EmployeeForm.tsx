import { useState } from "react";
import { Employee, Gender, TypeForm } from "./type";
import { createEmployee, updateEmployee } from "../services/employeeService";
import { Loading } from "../components/loading";
import { toast } from "sonner";

export const EmployeeForm = ({
  employee,
  setOpen,
  onEmployeeAdded,
  type,
}: {
  employee?: Employee;
  setOpen: (open: boolean) => void;
  onEmployeeAdded: () => void;
  type: TypeForm;
}) => {
  const [formData, setFormData] = useState<Employee>(
    employee ?? {
      id: 0,
      name: "",
      dateOfBirth: "",
      gender: "male",
      email: "",
      address: "",
    }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof Employee, string>>>(
    {}
  );
  const [loading, setLoading] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else {
      const nameParts = formData.name.trim().split(/\s+/);
      if (nameParts.length < 2) {
        newErrors.name = "Name must include both first and last name";
      } else if (formData.name.length < 2) {
        newErrors.name = "Name must be at least 2 characters";
      } else if (formData.name.length > 100) {
        newErrors.name = "Name cannot exceed 100 characters";
      } else if (!/^[\p{L}\s]+$/u.test(formData.name)) {
        newErrors.name = "Name can only contain letters, spaces";
      }
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of Birth is required";
    } else {
      const dob = new Date(formData.dateOfBirth);
      const today = new Date();
      if (dob > today) {
        newErrors.dateOfBirth = "Date of Birth cannot be in the future";
      } else {
        const age = today.getFullYear() - dob.getFullYear();
        if (age < 18) {
          newErrors.dateOfBirth = "Employee must be at least 18 years old";
        }
      }
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    } else if (formData.email.length > 255) {
      newErrors.email = "Email cannot exceed 255 characters";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    } else if (formData.address.length < 5) {
      newErrors.address = "Address must be at least 5 characters";
    } else if (formData.address.length > 500) {
      newErrors.address = "Address cannot exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const closeForm = () => {
    setFormData({
      id: 0,
      name: "",
      dateOfBirth: "",
      gender: "male",
      email: "",
      address: "",
    });
    setErrors({});
    setOpen(false);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast("Please fix the errors in the form");
      return;
    }

    try {
      setLoading(true);
      if (type === "add") {
        const res = await createEmployee({ ...formData });
        if (res) {
          onEmployeeAdded();
          toast("Employee added successfully");
          closeForm();
        } else {
          toast("Failed to add employee");
        }
      } else if (type === "edit") {
        if (!employee) return;
        const res = await updateEmployee(employee.id, formData);
        if (res) {
          onEmployeeAdded();
          toast("Employee updated successfully");
          closeForm();
        } else {
          toast("Failed to update employee");
        }
      }
    } catch (error) {
      toast(
        "An error occurred while processing the employee. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-[70vw] mx-auto p-8 bg-white rounded-lg shadow h-full overflow-y-auto">
        <div className="text-center">
          {type === "edit" ? (
            <h2 className="text-2xl font-bold mb-6">Edit Employee</h2>
          ) : (
            <h2 className="text-2xl font-bold mb-6">Add Employee</h2>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              className={`w-full p-2 border rounded-md ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter name"
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setErrors({ ...errors, name: undefined });
              }}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">
              Date of Birth
            </label>
            <input
              type="date"
              value={formData.dateOfBirth}
              className={`w-full p-2 border rounded-md ${
                errors.dateOfBirth ? "border-red-500" : "border-gray-300"
              }`}
              onChange={(e) => {
                setFormData({ ...formData, dateOfBirth: e.target.value });
                setErrors({ ...errors, dateOfBirth: undefined });
              }}
            />
            {errors.dateOfBirth && (
              <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">Gender</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-md"
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value as Gender })
              }
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              className={`w-full p-2 border rounded-md ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter email"
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setErrors({ ...errors, email: undefined });
              }}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">
              Address
            </label>
            <textarea
              value={formData.address}
              className={`w-full p-2 border rounded-md ${
                errors.address ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter address"
              onChange={(e) => {
                setFormData({ ...formData, address: e.target.value });
                setErrors({ ...errors, address: undefined });
              }}
            ></textarea>
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>
          <div className="flex justify-end gap-4">
            <button
              className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-md"
              onClick={closeForm}
              type="button"
            >
              Cancel
            </button>
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
