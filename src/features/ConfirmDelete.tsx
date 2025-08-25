import { useState } from "react";
import { deleteEmployee } from "../services/employeeService";
import { Loading } from "../components/loading";
import { toast } from "sonner";
import { Check, X } from "lucide-react";

export const ConfirmDelete = ({
  onClose,
  id,
  onEmployeeAdded,
}: {
  onClose: () => void;
  id: number;
  onEmployeeAdded: () => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteEmployee(id);
      onEmployeeAdded();
      onClose();
      toast.success("Employee deleted successfully");
    } catch (error) {
      toast.error("Failed to delete employee:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-4 rounded-md shadow">
        <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
        <p>Are you sure you want to delete this employee?</p>
        <div className="mt-4 flex justify-end">
          <button
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded mr-2"
            onClick={onClose}
          >
            <X size={20} />
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            onClick={handleDelete}
          >
            <Check size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
