import { useEffect, useRef, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { Send, Image, X, Circle, Zap, ChevronDown, Smile } from "lucide-react";

const formatTime = (date) =>
  new Date(date).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });

/* ── Avatar با fallback ── */
const Avatar = ({ src, name, size = "size-8" }) => {
  if (src) return (
    <img src={src} alt={name} className={`${size} rounded-full object-cover w-full h-full`} />
  );
  return (
    <div className={`${size} rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center w-full h-full`}>
      <span className="text-zinc-300 font-bold text-xs">
        {name?.charAt(0).toUpperCase() || "?"}
      </span>
    </div>
  );
};

/* ── Message Bubble ── */
const MessageBubble = ({ msg, isOwn, showAvatar, authUser, selectedUser }) => (
  <div className={`flex items-end gap-2 group ${isOwn ? "justify-end" : "justify-start"}`}>

    {!isOwn && (
      <div className={`shrink-0 size-7 rounded-full overflow-hidden border border-zinc-700 transition-opacity ${showAvatar ? "opacity-100" : "opacity-0"}`}>
        <Avatar src={selectedUser?.profilePic} name={selectedUser?.fullName} />
      </div>
    )}

    <div className={`flex flex-col gap-1 max-w-[65%] ${isOwn ? "items-end" : "items-start"}`}>
      {msg.image && (
        <div className={`rounded-2xl overflow-hidden border ${isOwn ? "border-yellow-500/20" : "border-zinc-700"}`}>
          <img src={msg.image} alt="attachment" className="max-w-xs max-h-60 object-cover" />
        </div>
      )}
      {msg.text && (
        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-lg ${
          isOwn
            ? "bg-gradient-to-br from-yellow-500 to-amber-600 text-black font-medium rounded-br-sm shadow-yellow-500/15"
            : "bg-zinc-800 text-zinc-100 border border-zinc-700/60 rounded-bl-sm"
        }`}>
          {msg.text}
        </div>
      )}
      <span className="text-[10px] text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity px-1">
        {formatTime(msg.createdAt)}
      </span>
    </div>

    {isOwn && (
      <div className={`shrink-0 size-7 rounded-full overflow-hidden border border-yellow-500/30 transition-opacity ${showAvatar ? "opacity-100" : "opacity-0"}`}>
        <Avatar src={authUser?.profilePic} name={authUser?.fullName} />
      </div>
    )}
  </div>
);

/* ══════════════════════════════════ */
const ChatContainer = () => {
  const { messages, getMessages, sendMessage, selectedUser, subscribeToMessages, unsubscribeFromMessages } = useChatStore();
  const { authUser } = useAuthStore();

  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const bottomRef = useRef(null);
  const fileRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
      subscribeToMessages();
    }
    return () => unsubscribeFromMessages();
  }, [selectedUser?._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleScroll = () => {
    const el = messagesRef.current;
    if (!el) return;
    setShowScrollBtn(el.scrollHeight - el.scrollTop - el.clientHeight > 200);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSend = async () => {
    if (!text.trim() && !imagePreview) return;
    setIsSending(true);
    try {
      await sendMessage({ text: text.trim(), image: imagePreview });
      setText("");
      setImagePreview(null);
    } finally {
      setIsSending(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 relative overflow-hidden">

      <style>{`
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .msg-anim { animation: msgIn 0.25s ease both; }
        .chat-bg {
          background-image: radial-gradient(circle at 2px 2px, rgba(234,179,8,0.025) 1px, transparent 1px);
          background-size: 28px 28px;
        }
      `}</style>

      {/* ── Header ── */}
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-zinc-800/60 bg-black/40 backdrop-blur-sm shrink-0">
        <div className="relative size-9 rounded-full overflow-hidden border-2 border-yellow-500/30 shadow-lg shadow-yellow-500/10">
          <Avatar src={selectedUser?.profilePic} name={selectedUser?.fullName} />
        </div>
        <div className="flex-1">
          <h3 className="text-white font-bold text-sm">{selectedUser?.fullName}</h3>
          <p className="text-green-400 text-[11px] flex items-center gap-1">
            <Circle className="size-1.5 fill-green-400" /> Online
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1">
          <Zap className="size-3 text-yellow-500 fill-yellow-500" />
          <span className="text-yellow-500/70 text-[10px] font-medium">Real-time</span>
        </div>
      </div>

      {/* ── Messages ── */}
      <div
        ref={messagesRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-2 chat-bg
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-800
          [&::-webkit-scrollbar-thumb]:rounded-full"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-zinc-700 gap-3">
            <div className="size-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <Smile className="size-6" />
            </div>
            <p className="text-xs">Say hello to {selectedUser?.fullName}!</p>
          </div>
        )}

        {messages.map((msg, i) => {
          const isOwn = msg.senderId === authUser?._id;
          const nextMsg = messages[i + 1];
          const showAvatar = !nextMsg || nextMsg.senderId !== msg.senderId;
          return (
            <div key={msg._id} className="msg-anim" style={{ animationDelay: `${Math.min(i * 0.03, 0.3)}s` }}>
              <MessageBubble
                msg={msg}
                isOwn={isOwn}
                showAvatar={showAvatar}
                authUser={authUser}
                selectedUser={selectedUser}
              />
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* scroll to bottom */}
      {showScrollBtn && (
        <button
          onClick={() => bottomRef.current?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-24 right-5 size-8 rounded-full bg-yellow-500 text-black flex items-center justify-center shadow-lg shadow-yellow-500/30 hover:scale-110 transition-transform z-10"
        >
          <ChevronDown className="size-4" />
        </button>
      )}

      {/* ── Image preview ── */}
      {imagePreview && (
        <div className="px-4 pb-2 shrink-0">
          <div className="relative inline-block">
            <img src={imagePreview} alt="preview" className="h-20 rounded-xl border border-zinc-700 object-cover" />
            <button
              onClick={() => setImagePreview(null)}
              className="absolute -top-2 -right-2 size-5 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}

      {/* ── Input bar ── */}
      <div className="px-4 py-3 border-t border-zinc-800/60 bg-black/30 backdrop-blur-sm shrink-0">
        <div className="flex items-end gap-2">
          <button
            onClick={() => fileRef.current?.click()}
            className="shrink-0 size-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-yellow-500 hover:border-yellow-500/30 transition-all hover:scale-105"
          >
            <Image className="size-4" />
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />

          <div className="flex-1 relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a message..."
              rows={1}
              className="w-full resize-none bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white text-sm placeholder-zinc-600
                focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/20
                transition-all leading-relaxed max-h-32 overflow-y-auto"
              style={{ scrollbarWidth: "none" }}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
              }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={isSending || (!text.trim() && !imagePreview)}
            className="shrink-0 size-9 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center text-black shadow-lg shadow-yellow-500/20
              hover:from-yellow-400 hover:to-amber-500 hover:scale-105 transition-all
              disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSending ? (
              <div className="size-3.5 border-2 border-black/40 border-t-black rounded-full animate-spin" />
            ) : (
              <Send className="size-3.5" />
            )}
          </button>
        </div>

        <p className="text-zinc-700 text-[10px] mt-1.5 text-center">
          Press <kbd className="bg-zinc-800 px-1 rounded text-zinc-600">Enter</kbd> to send ·{" "}
          <kbd className="bg-zinc-800 px-1 rounded text-zinc-600">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
};

export default ChatContainer;
