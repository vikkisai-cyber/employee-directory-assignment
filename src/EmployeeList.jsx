import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, deleteEmployee }) {
  return (
    <>
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          deleteEmployee={deleteEmployee}
        />
      ))}
    </>
  );
}

export default EmployeeList;