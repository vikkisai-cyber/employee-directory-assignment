
import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
} from "react";

import employeeReducer from "../reducers/employeeReducers";
import useFetch from "../hooks/useFetch";

import {
  getEmployees,
  addEmployeeAPI,
  updateEmployeeAPI,
  deleteEmployeeAPI,
} from "../services/employeeService";

const EmployeeContext = createContext();

const initialState = {
  employees: [],
  loading: true,
  error: "",
};

export function EmployeeProvider({ children }) {
  const [state, dispatch] = useReducer(
    employeeReducer,
    initialState
  );

  // Fetch employees using the custom hook
  const fetchEmployees = useCallback(() => {
    return getEmployees();
  }, []);

  const {
    data,
    loading,
    error,
  } = useFetch(fetchEmployees);

  // Update reducer when API data changes
  useEffect(() => {
    if (!loading && !error) {
      dispatch({
        type: "SET_EMPLOYEES",
        payload: data,
      });
    }
  }, [data, loading, error]);

  // Update loading and error states
  useEffect(() => {
    dispatch({
      type: "SET_LOADING",
      payload: loading,
    });

    dispatch({
      type: "SET_ERROR",
      payload: error,
    });
  }, [loading, error]);

  // Add employee
  const addEmployee = async (employee) => {
    try {
      dispatch({ type: "SET_ERROR", payload: "" });

      const result = await addEmployeeAPI(employee);

      dispatch({
        type: "ADD_EMPLOYEE",
        payload: {
          ...employee,
          id: result.id,
        },
      });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.message,
      });

      throw err;
    }
  };

  // Update employee
  const updateEmployee = async (employee) => {
    try {
      dispatch({ type: "SET_ERROR", payload: "" });

      await updateEmployeeAPI(employee.id, employee);

      dispatch({
        type: "UPDATE_EMPLOYEE",
        payload: employee,
      });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.message,
      });

      throw err;
    }
  };

  // Delete employee
  const deleteEmployee = async (id) => {
    try {
      dispatch({ type: "SET_ERROR", payload: "" });

      await deleteEmployeeAPI(id);

      dispatch({
        type: "DELETE_EMPLOYEE",
        payload: id,
      });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.message,
      });
    }
  };

  const value = {
    employees: state.employees,
    loading: state.loading,
    error: state.error,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
}

export const useEmployee = () => {
  return useContext(EmployeeContext);
};

export default EmployeeContext;
