// AuthImagePattern.jsx
import { Sparkles, Zap } from "lucide-react";

const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-zinc-900 to-black p-12 relative overflow-hidden">
      
      {/* Carbon fiber pattern overlay */}
      <div className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, yellow 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Yellow glow effects */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-yellow-500/10 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-yellow-500/10 rounded-full filter blur-3xl"></div>
      
      {/* Animated grid with yellow accents */}
      <div className="max-w-md text-center relative z-10">
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg bg-zinc-800 border-2 ${
                i % 2 === 0 
                  ? "border-yellow-500 animate-pulse shadow-lg shadow-yellow-500/20" 
                  : "border-zinc-700"
              } hover:border-yellow-400 hover:scale-110 transition-all duration-300`}
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        {/* Title with zap icon */}
        <h2 className="text-3xl font-bold mb-4 text-white flex items-center justify-center gap-2">
          {title}
          <Zap className="size-6 text-yellow-500 fill-yellow-500" />
        </h2>

        {/* Subtitle */}
        <p className="text-zinc-400 text-lg leading-relaxed">
          {subtitle}
        </p>

        {/* Decorative yellow line */}
        <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mt-8 rounded-full"></div>
      </div>
    </div>
  );
};

export default AuthImagePattern;