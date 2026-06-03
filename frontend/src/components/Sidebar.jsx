import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { Search, Users, Circle, MessageSquare, Zap } from "lucide-react";

/* ── Avatar با fallback حرف اول اسم ── */
const Avatar = ({ src, name, size = "size-10" }) => {
  if (src) return (
    <img src={src} alt={name} className={`${size} rounded-full object-cover w-full h-full`} />
  );
  return (
    <div className={`${size} rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center border border-zinc-700 w-full h-full`}>
      <span className="text-zinc-300 font-bold text-sm">
        {name?.charAt(0).toUpperCase() || "?"}
      </span>
    </div>
  );
};

const Sidebar = () => {
  const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const [search, setSearch] = useState("");
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filtered = users.filter((u) => {
    const matchName = u.fullName.toLowerCase().includes(search.toLowerCase());
    const matchOnline = showOnlineOnly ? onlineUsers.includes(u._id) : true;
    return matchName && matchOnline;
  });

  return (
    <div className="w-72 h-full flex flex-col bg-zinc-950 relative">

      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        .skeleton {
          background: linear-gradient(90deg, #18181b 25%, #27272a 50%, #18181b 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s ease-in-out infinite;
        }
        @keyframes sideReveal {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .user-row { animation: sideReveal 0.3s ease both; }
      `}</style>

      {/* ── Header ── */}
      <div className="px-4 pt-5 pb-4 border-b border-zinc-800/60">
        <div className="flex items-center gap-2 mb-4">
          <div className="size-7 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/20">
            <MessageSquare className="size-3.5 text-black" />
          </div>
          <h2 className="text-white font-bold text-sm tracking-wide">Chats</h2>
          <div className="ml-auto flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-full px-2 py-0.5">
            <Circle className="size-1.5 fill-green-500 text-green-500" />
            <span className="text-green-400 text-[10px] font-medium">{onlineUsers.length} online</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-zinc-600" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/20 transition-all"
          />
        </div>

        {/* Online toggle */}
        <button
          onClick={() => setShowOnlineOnly(!showOnlineOnly)}
          className={`mt-3 w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
            showOnlineOnly
              ? "bg-yellow-500/15 border border-yellow-500/30 text-yellow-500"
              : "bg-zinc-900 border border-zinc-800 text-zinc-500 hover:border-zinc-700"
          }`}
        >
          <Users className="size-3.5" />
          Online only
          <div className={`ml-auto size-4 rounded-full border flex items-center justify-center transition-all ${
            showOnlineOnly ? "bg-yellow-500 border-yellow-500" : "border-zinc-700"
          }`}>
            {showOnlineOnly && <div className="size-1.5 rounded-full bg-black" />}
          </div>
        </button>
      </div>

      {/* ── User list ── */}
      <div className="flex-1 overflow-y-auto py-2 space-y-0.5 px-2
        [&::-webkit-scrollbar]:w-1
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:bg-zinc-800
        [&::-webkit-scrollbar-thumb]:rounded-full">

        {isUsersLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-3 rounded-xl">
              <div className="skeleton size-10 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-24 rounded-full" />
                <div className="skeleton h-2 w-16 rounded-full" />
              </div>
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
            <Users className="size-8 mb-2 opacity-40" />
            <p className="text-xs">No users found</p>
          </div>
        ) : (
          filtered.map((user, i) => {
            const isOnline = onlineUsers.includes(user._id);
            const isSelected = selectedUser?._id === user._id;
            return (
              <button
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`user-row w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                  isSelected
                    ? "bg-yellow-500/10 border border-yellow-500/25"
                    : "hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
                }`}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                {/* selected indicator */}
                {isSelected && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-gradient-to-b from-yellow-500 to-amber-600 rounded-r-full" />
                )}

                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className={`size-10 rounded-full overflow-hidden border-2 transition-all ${
                    isSelected
                      ? "border-yellow-500/50 shadow-lg shadow-yellow-500/15"
                      : "border-zinc-800 group-hover:border-zinc-700"
                  }`}>
                    <Avatar src={user.profilePic} name={user.fullName} />
                  </div>
                  {isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-green-500 border-2 border-zinc-950 shadow-lg shadow-green-500/30" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 text-left overflow-hidden">
                  <p className={`text-sm font-semibold truncate transition-colors ${
                    isSelected ? "text-yellow-400" : "text-white group-hover:text-zinc-100"
                  }`}>
                    {user.fullName}
                  </p>
                  <p className={`text-[11px] mt-0.5 ${isOnline ? "text-green-400" : "text-zinc-600"}`}>
                    {isOnline ? "Online" : "Offline"}
                  </p>
                </div>

                {isSelected && (
                  <Zap className="size-3.5 text-yellow-500 fill-yellow-500 shrink-0" />
                )}
              </button>
            );
          })
        )}
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />
    </div>
  );
};

export default Sidebar;
