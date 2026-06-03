import { useChatStore } from "../store/useChatStore";
import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const ChatPage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="h-screen bg-black overflow-hidden relative">

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.04; }
          50%       { opacity: 0.08; }
        }
        .anim-fade  { animation: fadeIn 0.5s ease both; }
        .anim-left  { animation: slideInLeft 0.45s ease both; }
        .anim-right { animation: slideInRight 0.45s ease both; }

        .dot-grid {
          background-image: radial-gradient(circle at 1.5px 1.5px, #eab308 1px, transparent 1px);
          background-size: 32px 32px;
          animation: pulseGlow 6s ease-in-out infinite;
        }
        .glow-border {
          position: relative;
        }
        .glow-border::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, rgba(234,179,8,0.3), rgba(180,83,9,0.1), rgba(234,179,8,0.15));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}</style>

      {/* dot grid background */}
      <div className="absolute inset-0 dot-grid" />

      {/* glow orbs */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-yellow-500/4 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[250px] bg-amber-600/3 rounded-full filter blur-[100px] pointer-events-none" />

      {/* top glow line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

      {/* main layout */}
      <div className="relative z-10 flex items-center justify-center h-full pt-14 px-4 pb-4">
        <div
          className="glow-border w-full max-w-6xl h-full rounded-2xl overflow-hidden shadow-2xl shadow-black/80 anim-fade"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex h-full bg-zinc-950/90 backdrop-blur-sm rounded-2xl overflow-hidden">

            {/* sidebar */}
            <div className="anim-left h-full" style={{ animationDelay: "0.2s" }}>
              <Sidebar />
            </div>

            {/* divider */}
            <div className="w-px bg-gradient-to-b from-transparent via-yellow-500/20 to-transparent shrink-0" />

            {/* chat area */}
            <div className="flex-1 anim-right h-full overflow-hidden" style={{ animationDelay: "0.25s" }}>
              {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
