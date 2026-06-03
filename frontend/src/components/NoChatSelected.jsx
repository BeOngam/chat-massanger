import { MessageSquare, Zap, ArrowLeft } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full relative overflow-hidden bg-zinc-950">

      <style>{`
        @keyframes floatBob {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50%       { transform: translateY(-12px) rotate(2deg); }
        }
        @keyframes ripple {
          0%   { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .float-icon   { animation: floatBob 4s ease-in-out infinite; }
        .ripple-ring  { animation: ripple 2.5s ease-out infinite; }
        .ripple-ring2 { animation: ripple 2.5s ease-out 0.8s infinite; }
        .reveal-1 { animation: revealUp 0.6s ease 0.1s both; }
        .reveal-2 { animation: revealUp 0.6s ease 0.25s both; }
        .reveal-3 { animation: revealUp 0.6s ease 0.4s both; }
        .reveal-4 { animation: revealUp 0.6s ease 0.55s both; }
      `}</style>

      <div className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(234,179,8,0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      />

      {/* corner accents */}
      <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-yellow-500/15 rounded-tl-lg" />
      <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-yellow-500/15 rounded-tr-lg" />
      <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-yellow-500/15 rounded-bl-lg" />
      <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-yellow-500/15 rounded-br-lg" />

      <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-sm space-y-6">

        <div className="reveal-1 relative flex items-center justify-center">
          <div className="absolute size-24 rounded-full border border-yellow-500/20 ripple-ring" />
          <div className="absolute size-24 rounded-full border border-yellow-500/15 ripple-ring2" />
          <div className="float-icon relative">
            <div className="absolute inset-0 bg-yellow-500 rounded-2xl blur-xl opacity-20" />
            <div className="relative size-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-2xl shadow-yellow-500/30">
              <MessageSquare className="size-9 text-black" />
            </div>
            <div className="absolute -top-2 -right-2 size-7 rounded-full bg-black border border-yellow-500/40 flex items-center justify-center">
              <Zap className="size-3.5 text-yellow-500 fill-yellow-500" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="reveal-2 text-2xl font-bold text-white">No chat selected</h2>
          <p className="reveal-3 text-zinc-500 text-sm leading-relaxed">
            Pick a conversation from the sidebar to start messaging.
            Your chats are delivered in real-time.
          </p>
        </div>

        <div className="reveal-4 flex items-center gap-2 text-xs text-zinc-600 bg-zinc-900/60 border border-zinc-800 rounded-full px-4 py-2">
          <ArrowLeft className="size-3 text-yellow-500/60" />
          <span>Select a user from the left</span>
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;
