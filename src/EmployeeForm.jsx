import { useState } from "react";

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !department) {
      alert("All fields are required");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      email,
      department,
    };

    addEmployee(newEmployee);

    setName("");
    setEmail("");
    setDepartment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <button type="submit">Add Employee</button>
    </form>
  );
}

export default EmployeeForm;