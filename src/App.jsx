
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import EmployeeSearch from "./EmployeeSearch";
import EmployeeDetails from "./EmployeeDetails";

function App() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const addEmployee = (newEmployee) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);
  };

  const deleteEmployee = (id) => {
    setEmployees((prevEmployees) =>
      prevEmployees.filter((employee) => employee.id !== id)
    );
  };

  // Load mock employee data
  useEffect(() => {
    const employeeData = [
      {
        id: 1,
        name: "Saatvik",
        email: "vikki@gmail.com",
        department: "Engineering",
      },
      {
        id: 2,
        name: "Courtney",
        email: "cort@gmail.com",
        department: "Human Resources",
      },
      {
        id: 3,
        name: "Varun",
        email: "run@gmail.com",
        department: "Design",
      },
    ];

    setEmployees(employeeData);
    setLoading(false);
  }, []);

  // Search employees
  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Employee Directory</h1>

              <EmployeeForm addEmployee={addEmployee} />

              <EmployeeSearch
                search={search}
                setSearch={setSearch}
              />

              {loading ? (
                <h3>Loading Employees...</h3>
              ) : filteredEmployees.length === 0 ? (
                <h3>
                  {employees.length === 0
                    ? "No Employees Available"
                    : "No Employees Found"}
                </h3>
              ) : (
                <EmployeeList
                  employees={filteredEmployees}
                  deleteEmployee={deleteEmployee}
                />
              )}
            </>
          }
        />

        <Route
          path="/employees/:id"
          element={
            <EmployeeDetails employees={employees} />
          }
        />

      </Routes>
    </div>
  );
}

export default App;
