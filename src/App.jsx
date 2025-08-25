import { Toaster } from "sonner";
import "./App.css";
import { EmployeeTable } from "./features/EmployeeTable";

function App() {
  return (
    <div>
      <Toaster duration={2000} />
      <EmployeeTable />
    </div>
  );
}

export default App;
