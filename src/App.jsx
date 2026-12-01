import { useState, useEffect } from "react";
import EmployeeCard from "./EmployeeCard";

function App() {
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

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <h3>Loading Employees...</h3>
      ) : filteredEmployees.length === 0 ? (
        <h3>No Employees Found</h3>
      ) : (
        filteredEmployees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
          />
        ))
      )}
    </div>
  );
}

export default App;