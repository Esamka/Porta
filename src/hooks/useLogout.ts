import { clearAuthToken } from "@/lib/cookies";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      clearAuthToken();

      toast.success("Logged out successfully 👋");

      navigate("/login");
    } catch (error: unknown) {
      console.error("Logout error:", error);
      toast.error("Logout failed ❌");
    }
  };

  return { logout };
};
