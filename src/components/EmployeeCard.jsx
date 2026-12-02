
import { memo } from "react";
import { Link } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

function EmployeeCard({ employee, onEdit }) {
  const { deleteEmployee } = useEmployee();

  return (
    <div>
      <h3>{employee.name}</h3>
      <p>{employee.email}</p>
      <p>{employee.department}</p>

      <Link to={`/employees/${employee.id}`}>
        View Details
      </Link>

      <button onClick={() => onEdit(employee)}>
        Edit
      </button>

      <button onClick={() => deleteEmployee(employee.id)}>
        Delete
      </button>
    </div>
  );
}

export default memo(EmployeeCard);
