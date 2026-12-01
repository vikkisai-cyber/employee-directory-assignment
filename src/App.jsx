import { useState, useEffect } from "react"; 
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import EmployeeSearch from "./EmployeeSearch";


function App() {
  const addEmployee = (newEmployee) => {
  setEmployees([...employees, newEmployee]);
};
  
  const deleteEmployee = (id) => {
  setEmployees(
    employees.filter((employee) => employee.id !== id)
  );
};

  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const employeeData = [
      { id: 1, name: "Saatvik", email: "vikki@gmail.com" },
      { id: 2, name: "Courtney", email: "cort@gmail.com" },
      { id: 3, name: "Varun", email: "run@gmail.com" },
    ];

    setEmployees(employeeData);
    setLoading(false);
  }, []);

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Employee Directory</h1>
      <EmployeeForm addEmployee={addEmployee} />
      <EmployeeSearch
  search={search}
  setSearch={setSearch}
/>

      {loading ? (
        <h3>Loading Employees...</h3>
      ) : filteredEmployees.length === 0 ? (
        <h3>No Employees Found</h3>
      ) : (
        <EmployeeList
        employees={filteredEmployees}
        deleteEmployee={deleteEmployee}
      />
      )}
    </div>
  );
}

export default App;