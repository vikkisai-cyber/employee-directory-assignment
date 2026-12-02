
import { useState } from "react";

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !department.trim()) {
      setError("All fields are required");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
    };

    addEmployee(newEmployee);

    setName("");
    setEmail("");
    setDepartment("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>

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

      <button type="submit">Add Employee</button>

      {error && <p>{error}</p>}
    </form>
  );
}

export default EmployeeForm;
