
import { Link, useParams } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

function EmployeeDetails() {
  const { employees, loading, error } = useEmployee();
  const { id } = useParams();

  // Wait until employee data has loaded
  if (loading) {
    return (
      <div>
        <h2>Loading Employee Details...</h2>
      </div>
    );
  }

  // Display API error if fetching failed
  if (error) {
    return (
      <div>
        <h2>Unable to Load Employee Details</h2>
        <p>{error}</p>
        <Link to="/">Back to Employee Directory</Link>
      </div>
    );
  }

  // Find employee using the URL ID
  const employee = employees.find(
    (item) => String(item.id) === id
  );

  // Handle invalid employee ID
  if (!employee) {
    return (
      <div>
        <h2>Employee Not Found</h2>
        <p>The requested employee does not exist.</p>
        <Link to="/">Back to Employee Directory</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Employee Details</h1>

      <h2>{employee.name}</h2>

      <p>
        <strong>Employee ID:</strong> {employee.id}
      </p>

      <p>
        <strong>Email:</strong> {employee.email}
      </p>

      <p>
        <strong>Department:</strong> {employee.department}
      </p>

      <Link to="/">Back to Employee Directory</Link>
    </div>
  );
}

export default EmployeeDetails;
