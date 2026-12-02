
import { Link } from "react-router-dom";

function EmployeeCard(props) {
  return (
    <div>
      <h3>{props.employee.name}</h3>
      <p>{props.employee.email}</p>
      <p>{props.employee.department}</p>

      <Link to={`/employees/${props.employee.id}`}>
        View Details
      </Link>

      <button
        onClick={() => props.deleteEmployee(props.employee.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default EmployeeCard;
