import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";
import { getAuthToken } from "@/lib/cookies";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { logout } = useLogout();
  const navigate = useNavigate();

  useEffect(() => {
    const token = getAuthToken();
    if (!token) navigate("/login");
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Welcome 
      </h1>
      <Button
        onClick={logout}
        className="bg-red-600 hover:bg-red-700 text-white text-lg px-6 py-3 rounded-lg"
      >
        Logout
      </Button>
    </div>
  );
}
