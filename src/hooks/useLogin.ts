import { api } from "@/lib/axios";
import { setAuthToken } from "@/lib/cookies";
import { LoginFormData } from "@/lib/validation";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const useLogin = () => {
  const navigate = useNavigate();

  const login = async (data: LoginFormData) => {
    try {
      const response = await api.post("/users/api/Auth/login", data);

      const token = response.data.token;

      if (token) {
        setAuthToken(token);

        toast.success("Login successful ✅");

        navigate("/dashboard");
      } else {
        toast.error("No token received from server ❌");
      }

      return response.data;
    } catch (error: unknown) {
      console.error("Login failed:", error);
      toast.error("Invalid username or password ❌");
      throw error;
    }
  };

  return { login };
};
