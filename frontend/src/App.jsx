
import EmployeeList from "./components/EmployeeList";
import TaskList from "./components/TaskList";
import Dashboard from "./components/Dashboard";

console.log("App.jsx wird geladen!");

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Cloud Onboarding Asset System</h1>
      <Dashboard />
      <EmployeeList />
      <TaskList />
    </div>
  );
}
