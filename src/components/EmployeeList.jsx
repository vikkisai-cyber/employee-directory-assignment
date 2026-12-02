
import { memo } from "react";
import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onEdit }) {
  return (
    <>
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onEdit={onEdit}
        />
      ))}
    </>
  );
}

export default memo(EmployeeList);
