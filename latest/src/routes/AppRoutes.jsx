import { useAuth } from "../context/AuthContext";
import Login from "../auth/Login";
import AdminDashboard from "../Components/AdminDashboard/AdminDashboard";
import TrainerPanel from "../Components/TrainerPanel/TrainerPanel";
import StudentInbox from "../Components/StudentInbox/StudentInbox";

export default function AppRoutes() {
  const { user } = useAuth();

  if (!user) return <Login />;
  if (user.role === "admin") return <AdminDashboard />;
  if (user.role === "trainer") return <TrainerPanel />;
  if (user.role === "student") return <StudentInbox />;

  return <div>Unknown role</div>;
}