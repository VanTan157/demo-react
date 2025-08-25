import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import { Loading } from "../components/loading";
import { EmployeeForm } from "./EmployeeForm";
import { Employee, TypeForm } from "./type";
import { ConfirmDelete } from "./ConfirmDelete";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Plus,
  SquarePen,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

export const EmployeeTable = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [open, setOpen] = useState<boolean>(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [employee, setEmployee] = useState<Employee | undefined>(undefined);
  const [idToDelete, setIdToDelete] = useState<number>(0);
  const [type, setType] = useState<TypeForm>("add");
  const [sortName, setSortName] = useState<"asc" | "desc" | undefined>(
    undefined
  );
  const [sortAddress, setSortAddress] = useState<"asc" | "desc" | undefined>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState<string>("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await getEmployees();
      setEmployees(data);
      applyFilterAndSort(data, searchTerm, sortName, sortAddress);
    } catch (error) {
      toast(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    applyFilterAndSort(employees, searchTerm, sortName, sortAddress);
  }, [searchTerm, sortName, sortAddress, employees]);

  const handleEdit = (employee: Employee) => {
    setEmployee(employee);
    setOpen(true);
    setType("edit");
  };

  const handleAdd = () => {
    setEmployee(undefined);
    setOpen(true);
    setType("add");
  };

  const handleDelete = (id: number) => {
    setIdToDelete(id);
    setOpenDelete(true);
  };

  const parseName = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/);
    const lastName = parts.shift() as string;
    const firstName = parts.pop() as string;
    const middleName = parts.join(" ") as string;

    return { firstName, middleName, lastName };
  };

  const applyFilterAndSort = (
    data: Employee[],
    search: string,
    sortName: "asc" | "desc" | undefined,
    sortAddress: "asc" | "desc" | undefined
  ) => {
    let result = [...data];

    if (search.trim()) {
      result = result.filter(
        (employee) =>
          employee.name.toLowerCase().includes(search.toLowerCase()) ||
          employee.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortName) {
      result = result.sort((a, b) => {
        const nameA = parseName(a.name);
        const nameB = parseName(b.name);
        const order = sortName === "asc" ? 1 : -1;

        const firstNameComparison = nameA.firstName.localeCompare(
          nameB.firstName
        );
        if (firstNameComparison !== 0) return firstNameComparison * order;
        const middleNameComparison = nameA.middleName.localeCompare(
          nameB.middleName
        );
        if (middleNameComparison !== 0) return middleNameComparison * order;
        return nameA.lastName.localeCompare(nameB.lastName) * order;
      });
    } else if (sortAddress) {
      result = result.sort((a, b) => {
        return sortAddress === "asc"
          ? a.address.localeCompare(b.address)
          : b.address.localeCompare(a.address);
      });
    }
    setFilteredEmployees(result);
  };

  const sortByName = () => {
    const newSortName =
      sortName === undefined ? "asc" : sortName === "asc" ? "desc" : "asc";
    setSortName(newSortName);
    setSortAddress(undefined);
  };

  const sortByAddress = () => {
    const newSortAddress =
      sortAddress === undefined
        ? "asc"
        : sortAddress === "asc"
        ? "desc"
        : "asc";
    setSortAddress(newSortAddress);
    setSortName(undefined);
  };

  const handleSearch = (search: string) => {
    setSearchTerm(search);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="w-[100vw] p-8">
      {open && (
        <EmployeeForm
          employee={employee}
          setOpen={setOpen}
          onEmployeeAdded={fetchEmployees}
          type={type}
        />
      )}
      {openDelete && (
        <ConfirmDelete
          id={idToDelete}
          onClose={() => setOpenDelete(false)}
          onEmployeeAdded={fetchEmployees}
        />
      )}
      <div className="flex justify-between items-center mb-4 gap-8">
        <h1 className="text-2xl font-bold text-gray-800">Employee List</h1>
        <input
          type="text"
          placeholder="Search by name or email"
          className="border border-gray-300 rounded-md p-2 flex-1"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleAdd}
        >
          <Plus size={20} />
        </button>
      </div>
      <table className="w-[100%] table-fixed  ">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left w-[5%] break-words">ID</th>
            <th className="px-4 py-2 text-left w-[15%] break-words">
              <span className="flex items-center gap-2">
                Name
                {sortName === undefined ? (
                  <ArrowUpDown
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByName}
                  />
                ) : sortName === "desc" ? (
                  <ArrowDown
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByName}
                  />
                ) : (
                  <ArrowUp
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByName}
                  />
                )}
              </span>
            </th>
            <th className="px-4 py-2 text-left w-[10%] break-words">
              Date of Birth
            </th>
            <th className="px-4 py-2 text-left w-[10%] break-words">Gender</th>
            <th className="px-4 py-2 text-left w-[15%] break-words">Email</th>
            <th className="px-4 py-2 text-left w-[25%] break-words">
              <span className="flex items-center gap-2">
                Address
                {sortAddress === undefined ? (
                  <ArrowUpDown
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByAddress}
                  />
                ) : sortAddress === "desc" ? (
                  <ArrowDown
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByAddress}
                  />
                ) : (
                  <ArrowUp
                    size={16}
                    className="cursor-pointer"
                    onClick={sortByAddress}
                  />
                )}
              </span>
            </th>
            <th className="px-4 py-2 text-left w-[10%] break-words">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border-b w-[5%] break-words">
                {employee.id}
              </td>
              <td className="px-4 py-2 border-b w-[15%] break-words">
                {employee.name}
              </td>
              <td className="px-4 py-2 border-b w-[10%] break-words">
                {employee.dateOfBirth}
              </td>
              <td className="px-4 py-2 border-b w-[10%] break-words">
                {employee.gender}
              </td>
              <td className="px-4 py-2 border-b w-[15%] break-words">
                {employee.email}
              </td>
              <td className="px-4 py-2 border-b w-[25%] break-words whitespace-normal">
                {employee.address}
              </td>
              <td className="px-4 py-2 border-b w-[10%]">
                <button
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  onClick={() => handleEdit(employee)}
                >
                  <SquarePen size={20} />
                </button>
                <button
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(employee.id)}
                >
                  <Trash2 size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
