import EmployeeCard from "./EmployeeCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to the Dashboard</h1>
        <EmployeeCard />
        <EmployeeCard />
    </div>
  );
}
export default Dashboard;