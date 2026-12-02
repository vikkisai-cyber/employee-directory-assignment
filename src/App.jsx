
import { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import EmployeeSearch from "./components/EmployeeSearch";
import EmployeeDetails from "./components/EmployeeDetails";

import { useEmployee } from "./context/EmployeeContext";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);

  const {
    employees,
    loading,
    error,
  } = useEmployee();

  // Optimize employee filtering
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.name} ${employee.email} ${employee.department}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [employees, search]);

  return (
    <ErrorBoundary>
      <div>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Employee Directory</h1>

                <EmployeeForm
                  editingEmployee={editingEmployee}
                  setEditingEmployee={setEditingEmployee}
                />

                <EmployeeSearch
                  search={search}
                  setSearch={setSearch}
                />

                {error && (
                  <p style={{ color: "red" }}>{error}</p>
                )}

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
                    onEdit={setEditingEmployee}
                  />
                )}
              </>
            }
          />

          <Route
            path="/employees/:id"
            element={<EmployeeDetails />}
          />
        </Routes>
      </div>
    </ErrorBoundary>
  );
}

export default App;
