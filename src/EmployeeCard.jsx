function EmployeeCard(props) {
  return (
    <div>
      <h3>{props.employee.name}</h3>
      <p>{props.employee.email}</p>
    </div>
  );
}

export default EmployeeCard;