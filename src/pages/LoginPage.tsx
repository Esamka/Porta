import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/lib/validation";
import { useLogin } from "@/hooks/useLogin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useLogin();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      await login(data);
      toast.success("Login successful ✅");
    } catch (error) {
      toast.error("Invalid username or password ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* 🖼️ الخلفية */}
      <img
        src="/bg-login.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80 scale-105"
      />

      {/* 🧱 الكارد */}
      <Card className="w-[400px] shadow-2xl rounded-2xl border border-gray-100 bg-white/90 relative z-10">
        <CardHeader className="space-y-2">
          <CardTitle className="text-center text-3xl font-semibold text-blue-700">
            Welcome to Porta
          </CardTitle>
          <p className="text-center text-gray-500 text-sm">
            Sign in to access your secure dashboard
          </p>
        </CardHeader>

        <CardContent className="pt-6 pb-8 px-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Username */}
            <div className="space-y-2">
              <Label
                htmlFor="userName"
                className="text-sm font-medium text-gray-700"
              >
                Username
              </Label>
              <Input
                id="userName"
                placeholder="Enter your username"
                {...register("userName")}
                className="h-11 px-3 border-gray-300 focus-visible:ring-blue-500"
              />
              {errors.userName && (
                <p className="text-sm text-red-500">
                  {errors.userName.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  {...register("password")}
                  className="h-11 pr-10 border-gray-300 focus-visible:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Sign in button */}
            <Button
              type="submit"
              className="w-full h-11 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-all"
              disabled={!isValid || loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
