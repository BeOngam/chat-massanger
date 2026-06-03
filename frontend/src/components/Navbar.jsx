import { Link } from "react-router-dom";
import { useAuthStore } from '/src/store/useAuthStore.js';
import { LogOut, MessageSquare, Settings, User, Home, Zap } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed w-full top-0 z-40 bg-gradient-to-r from-zinc-900 to-black border-b border-zinc-800 backdrop-blur-lg">
      
      {/* Carbon fiber pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, yellow 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Yellow glow effect */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-yellow-500/5 rounded-full filter blur-3xl"></div>

      <div className="container mx-auto px-4 h-14 relative z-10">
        <div className="flex items-center justify-between h-full">
          
          {/* Logo Section */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-500 rounded-lg blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative size-8 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/20 transform group-hover:scale-110 transition-all duration-300">
                  <MessageSquare className="w-4 h-4 text-black" />
                </div>
              </div>
              <h1 className="text-base font-bold text-white">
                Chatty
                <span className="text-yellow-500 ml-1">.</span>
              </h1>
            </Link>

            {/* Home Link */}
            <Link 
              to="/" 
              className="hidden md:flex items-center gap-1.5 text-zinc-400 hover:text-yellow-500 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="text-xs">Home</span>
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            
            {/* Settings Link*/}
            <Link
              to="/settings"
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-zinc-400 hover:text-yellow-500 rounded-lg transition-all duration-200 hover:bg-zinc-800/50"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-xs">Settings</span>
            </Link>

            {authUser ? (
              <>
                {/* Profile Link */}
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-zinc-400 hover:text-yellow-500 rounded-lg transition-all duration-200 hover:bg-zinc-800/50"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-xs">Profile</span>
                </Link>

                {/* User Badge */}
                <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-zinc-800/50 rounded-lg border border-zinc-700">
                  <div className="size-5 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-black">
                      {authUser.fullName?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-300 max-w-[80px] truncate">
                    {authUser.fullName?.split(' ')[0]}
                  </span>
                </div>

                {/* Logout Button */}
                <button 
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-yellow-500 rounded-lg transition-all duration-200 border border-zinc-700 hover:border-yellow-500/30 group"
                  onClick={logout}
                >
                  <LogOut className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
                  <span className="hidden sm:inline text-xs">Logout</span>
                  <Zap className="w-2.5 h-2.5 text-yellow-500/50 group-hover:text-yellow-500 transition-colors" />
                </button>
              </>
            ) : (
              /* Auth Buttons */
              <div className="flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-zinc-300 hover:text-yellow-500 rounded-lg transition-all duration-200 hover:bg-zinc-800/50 text-xs"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-3 py-1.5 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-medium rounded-lg hover:from-yellow-400 hover:to-amber-500 transition-all duration-200 shadow-lg shadow-yellow-500/20 text-xs"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom border gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
    </header>
  );
};

export default Navbar;