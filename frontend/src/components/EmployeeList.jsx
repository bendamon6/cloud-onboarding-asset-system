import { useEffect, useState } from "react";
import {
  getEmployees,
  deleteEmployee
} from "../api/employees";
import EmployeeCreateForm from "./EmployeeCreateForm";
import EmployeeEditForm from "./EmployeeEditForm";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const loadEmployees = () => {
    getEmployees()
      .then((res) => setEmployees(res))
      .catch((error) => {
        console.error("Failed to load employees:", error);
        setEmployees([]);   // ← verhindert weißen Bildschirm
      });
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div>
      <h2>Mitarbeiter</h2>

      <EmployeeCreateForm onCreated={loadEmployees} />

      <ul className="employee-list">
        {employees.map((e) => (
          <li key={e.id} style={{ marginBottom: "10px" }}>
            <strong>{e.first_name} {e.last_name}</strong> – {e.email} – {e.department}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => setEditingEmployee(e)}
            >
              Bearbeiten
            </button>

            <button
              className="delete-btn"
              onClick={async () => {
                await deleteEmployee(e.id);
                loadEmployees();
              }}
            >
              Löschen
            </button>
          </li>
        ))}
      </ul>

      {editingEmployee && (
        <EmployeeEditForm
          employee={editingEmployee}
          onUpdated={() => {
            setEditingEmployee(null);
            loadEmployees();
          }}
          onCancel={() => setEditingEmployee(null)}
        />
      )}
    </div>
  );
}
