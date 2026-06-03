import { useState } from "react";
import { useAuthStore } from '/src/store/useAuthStore.js';
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Zap, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import AuthImagePattern from "../components/AuthImagePattern";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login, isLoggingIn } = useAuthStore();

  const validateForm = () => {
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      await login(formData);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      
      {/* LEFT SIDE - فرم ورود با تم مشکی و زرد */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12 relative overflow-hidden bg-gradient-to-br from-zinc-900 to-black">
        
        {/* Carbon fiber pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, yellow 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Yellow glow effects */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-yellow-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-yellow-500/10 rounded-full filter blur-3xl"></div>

        {/* Main form card */}
        <div className="w-full max-w-md space-y-8 bg-black/40 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-zinc-800 relative z-10 hover:border-yellow-500/30 transition-colors duration-300">
          
          {/* Logo and header */}
          <div className="text-center">
            <div className="flex flex-col items-center gap-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative size-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-xl shadow-yellow-500/20 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <MessageSquare className="size-8 text-black" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-bold text-white flex items-center gap-2 justify-center">
                  Welcome Back
                  <Zap className="size-6 text-yellow-500" />
                </h1>
                <p className="text-zinc-400">
                  Sign in to continue your conversations
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Email
              </label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Mail className="size-5 text-zinc-500 group-focus-within:text-yellow-500 transition-colors" />
                </div>
                <input
                  type="email"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-xl 
                  text-white placeholder-zinc-500
                  focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 
                  transition-all hover:border-zinc-600"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock className="size-5 text-zinc-500 group-focus-within:text-yellow-500 transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-10 pr-12 py-3 bg-zinc-800/50 border border-zinc-700 rounded-xl 
                  text-white placeholder-zinc-500
                  focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 
                  transition-all hover:border-zinc-600"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-yellow-500 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-zinc-600 mt-1">At least 6 characters</p>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-xs text-zinc-500 hover:text-yellow-500 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold py-3 px-4 rounded-xl 
              hover:from-yellow-400 hover:to-amber-500 transform hover:scale-[1.02] transition-all duration-200
              shadow-lg shadow-yellow-500/20 disabled:opacity-50 disabled:cursor-not-allowed
              flex items-center justify-center gap-2 text-lg mt-4"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <LogIn className="size-5" />
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="text-center pt-4">
            <p className="text-zinc-400">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-yellow-500 hover:text-yellow-400 font-semibold hover:underline inline-flex items-center gap-1 group"
              >
                Create account
                <Zap className="size-4 opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
            </p>
          </div>

          {/* Terms */}
          <div className="text-center text-xs text-zinc-700 pt-2 border-t border-zinc-800">
            By signing in, you agree to our Terms and Privacy Policy
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Pattern */}
      <AuthImagePattern
        title="Welcome back to Chatty"
        subtitle="Log in to continue connecting with your friends and loved ones."
      />
    </div>
  );
};

export default LoginPage;