
import { useState, useEffect } from "react";
import { useEmployee } from "../context/EmployeeContext";

function EmployeeForm({ editingEmployee, setEditingEmployee }) {
  const { addEmployee, updateEmployee } = useEmployee();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setEmail(editingEmployee.email);
      setDepartment(editingEmployee.department);
    } else {
      setName("");
      setEmail("");
      setDepartment("");
    }
  }, [editingEmployee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !department.trim()) {
      setError("All fields are required");
      return;
    }

    const employee = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
    };

    try {
      setError("");

      if (editingEmployee) {
        await updateEmployee({
          ...employee,
          id: editingEmployee.id,
        });
      } else {
        await addEmployee(employee);
      }

      setName("");
      setEmail("");
      setDepartment("");
      setEditingEmployee(null);
    } catch (err) {
      setError(err.message || "Operation failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        required
      />

      <button type="submit">
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </button>

      {editingEmployee && (
        <button
          type="button"
          onClick={() => setEditingEmployee(null)}
        >
          Cancel
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default EmployeeForm;
