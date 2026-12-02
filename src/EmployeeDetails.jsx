
import { Link, useParams } from "react-router-dom";

function EmployeeDetails({ employees }) {
  const { id } = useParams();

  const employee = employees.find(
    (item) => String(item.id) === id
  );

  if (!employee) {
    return (
      <div>
        <h2>Employee Not Found</h2>
        <Link to="/">Back to Employee Directory</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Employee Details</h1>

      <h2>{employee.name}</h2>
      <p>Email: {employee.email}</p>
      <p>Department: {employee.department}</p>
      <p>Employee ID: {employee.id}</p>

      <Link to="/">Back to Employee Directory</Link>
    </div>
  );
}

export default EmployeeDetails;
