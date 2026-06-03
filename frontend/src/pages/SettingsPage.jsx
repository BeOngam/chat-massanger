import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import {
  Bell, MessageSquare, Shield, Trash2, Key,
  Zap, Volume2, VolumeX, Monitor, Eye, EyeOff,
  CheckCircle, ChevronRight, AlertTriangle, Lock
} from "lucide-react";
import toast from "react-hot-toast";

/* ── Toggle Switch ── */
const Toggle = ({ enabled, onToggle }) => (
  <button
    onClick={onToggle}
    className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
      enabled ? "bg-gradient-to-r from-yellow-500 to-amber-600 shadow-lg shadow-yellow-500/20" : "bg-zinc-800 border border-zinc-700"
    }`}
  >
    <div className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-md transition-all duration-300 ${
      enabled ? "translate-x-5" : "translate-x-0"
    }`} />
  </button>
);

/* ── Section Card ── */
const Section = ({ icon: Icon, title, children }) => (
  <div className="bg-black/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-yellow-500/15 transition-colors duration-300">
    <div className="flex items-center gap-3 px-6 py-4 border-b border-zinc-800/60">
      <div className="size-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
        <Icon className="size-4 text-yellow-500" />
      </div>
      <h3 className="text-white font-bold text-sm">{title}</h3>
    </div>
    <div className="divide-y divide-zinc-800/60">{children}</div>
  </div>
);

/* ── Setting Row ── */
const Row = ({ label, desc, children }) => (
  <div className="flex items-center justify-between px-6 py-4 hover:bg-zinc-900/30 transition-colors">
    <div className="flex-1 mr-4">
      <p className="text-zinc-200 text-sm font-medium">{label}</p>
      {desc && <p className="text-zinc-600 text-xs mt-0.5">{desc}</p>}
    </div>
    {children}
  </div>
);

/* ════════════════════════════════════ */
const SettingsPage = () => {
  const { authUser, logout } = useAuthStore();

  /* notification settings */
  const [notifSound, setNotifSound] = useState(true);
  const [desktopNotif, setDesktopNotif] = useState(false);

  /* chat settings */
  const [enterToSend, setEnterToSend] = useState(true);
  const [showTimestamp, setShowTimestamp] = useState(true);
  const [showTyping, setShowTyping] = useState(true);

  /* privacy settings */
  const [hideOnlineStatus, setHideOnlineStatus] = useState(false);
  const [hideReadReceipts, setHideReadReceipts] = useState(false);

  /* password modal */
  const [showPassModal, setShowPassModal] = useState(false);
  const [passForm, setPassForm] = useState({ current: "", newPass: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);

  /* delete modal */
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const requestDesktopNotif = async () => {
    if (!("Notification" in window)) return toast.error("Browser doesn't support notifications");
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setDesktopNotif(true);
      new Notification("Chatty ⚡", { body: "Desktop notifications enabled!" });
      toast.success("Notifications enabled!");
    } else {
      toast.error("Permission denied");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!passForm.current || !passForm.newPass || !passForm.confirm)
      return toast.error("Fill all fields");
    if (passForm.newPass.length < 6)
      return toast.error("Password must be at least 6 characters");
    if (passForm.newPass !== passForm.confirm)
      return toast.error("Passwords don't match");
    // TODO: call API
    toast.success("Password changed!");
    setShowPassModal(false);
    setPassForm({ current: "", newPass: "", confirm: "" });
  };

  const handleDeleteAccount = () => {
    if (deleteConfirm !== authUser?.fullName)
      return toast.error("Name doesn't match");
    // TODO: call API
    toast.success("Account deleted");
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black pt-20 pb-12 relative overflow-hidden">

      <style>{`
        @keyframes modalIn {
          from { opacity:0; transform: scale(0.95) translateY(10px); }
          to   { opacity:1; transform: scale(1) translateY(0); }
        }
        .modal-anim { animation: modalIn 0.2s ease both; }
      `}</style>

      {/* bg dots */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle at 1.5px 1.5px, #eab308 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
      <div className="absolute top-32 right-20 w-80 h-80 bg-yellow-500/4 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-60 h-60 bg-amber-600/4 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 relative z-10 space-y-4">

        {/* header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white flex items-center gap-2">
            Settings
            <Zap className="size-6 text-yellow-500 fill-yellow-500" />
          </h1>
          <p className="text-zinc-600 text-sm mt-1">Customize your Chatty experience</p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-500 to-amber-600 mt-3 rounded-full" />
        </div>

        {/* ── Notifications ── */}
        <Section icon={Bell} title="Notifications">
          <Row label="Message Sound" desc="Play a sound when you receive a message">
            <Toggle enabled={notifSound} onToggle={() => {
              setNotifSound(!notifSound);
              toast.success(notifSound ? "Sound off" : "Sound on");
            }} />
          </Row>
          <Row label="Desktop Notifications" desc="Show browser notifications for new messages">
            <Toggle enabled={desktopNotif} onToggle={() => {
              if (!desktopNotif) requestDesktopNotif();
              else { setDesktopNotif(false); toast.success("Notifications disabled"); }
            }} />
          </Row>
        </Section>

        {/* ── Chat ── */}
        <Section icon={MessageSquare} title="Chat Preferences">
          <Row label="Enter to Send" desc="Press Enter to send, Shift+Enter for new line">
            <Toggle enabled={enterToSend} onToggle={() => {
              setEnterToSend(!enterToSend);
              toast.success(enterToSend ? "Enter = new line" : "Enter = send");
            }} />
          </Row>
          <Row label="Show Timestamps" desc="Display time on each message">
            <Toggle enabled={showTimestamp} onToggle={() => setShowTimestamp(!showTimestamp)} />
          </Row>
          <Row label="Typing Indicator" desc="Show when someone is typing">
            <Toggle enabled={showTyping} onToggle={() => setShowTyping(!showTyping)} />
          </Row>
        </Section>

        {/* ── Privacy ── */}
        <Section icon={Shield} title="Privacy">
          <Row label="Hide Online Status" desc="Others won't see when you're active">
            <Toggle enabled={hideOnlineStatus} onToggle={() => {
              setHideOnlineStatus(!hideOnlineStatus);
              toast.success(hideOnlineStatus ? "Online status visible" : "Online status hidden");
            }} />
          </Row>
          <Row label="Hide Read Receipts" desc="Others won't see when you've read messages">
            <Toggle enabled={hideReadReceipts} onToggle={() => setHideReadReceipts(!hideReadReceipts)} />
          </Row>
        </Section>

        {/* ── Account ── */}
        <Section icon={Lock} title="Account">
          <Row label="Change Password" desc="Update your account password">
            <button
              onClick={() => setShowPassModal(true)}
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-yellow-500 border border-zinc-800 hover:border-yellow-500/30 px-3 py-1.5 rounded-lg transition-all"
            >
              <Key className="size-3.5" /> Change
              <ChevronRight className="size-3" />
            </button>
          </Row>
          <Row label="Delete Account" desc="Permanently delete your account and all data">
            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-400 border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg transition-all hover:bg-red-500/5"
            >
              <Trash2 className="size-3.5" /> Delete
            </button>
          </Row>
        </Section>

        {/* version */}
        <p className="text-center text-zinc-800 text-xs pt-2">
          Chatty v1.0.0 · Built by <span className="text-zinc-600">@BeOngam</span>
        </p>
      </div>

      {/* ════ Change Password Modal ════ */}
      {showPassModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          onClick={(e) => e.target === e.currentTarget && setShowPassModal(false)}>
          <div className="modal-anim w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <Key className="size-4 text-yellow-500" />
              </div>
              <h3 className="text-white font-bold">Change Password</h3>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              {[
                { label: "Current Password", key: "current", placeholder: "••••••••" },
                { label: "New Password", key: "newPass", placeholder: "At least 6 characters" },
                { label: "Confirm New Password", key: "confirm", placeholder: "Repeat new password" },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="text-zinc-400 text-xs font-medium mb-1.5 block">{label}</label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder={placeholder}
                      value={passForm[key]}
                      onChange={(e) => setPassForm({ ...passForm, [key]: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/20 transition-all pr-10"
                    />
                    {key === "confirm" && (
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-yellow-500 transition-colors">
                        {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowPassModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-700 transition-all text-sm">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold hover:from-yellow-400 hover:to-amber-500 transition-all text-sm shadow-lg shadow-yellow-500/20">
                  Save Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════ Delete Account Modal ════ */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          onClick={(e) => e.target === e.currentTarget && setShowDeleteModal(false)}>
          <div className="modal-anim w-full max-w-md bg-zinc-950 border border-red-500/20 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="size-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <AlertTriangle className="size-4 text-red-500" />
              </div>
              <h3 className="text-white font-bold">Delete Account</h3>
            </div>
            <p className="text-zinc-500 text-sm mb-5 leading-relaxed">
              This action is <span className="text-red-400 font-medium">permanent</span> and cannot be undone.
              All your messages and data will be deleted.
            </p>

            <div className="mb-4">
              <label className="text-zinc-400 text-xs font-medium mb-1.5 block">
                Type your name <span className="text-white font-semibold">"{authUser?.fullName}"</span> to confirm
              </label>
              <input
                type="text"
                placeholder={authUser?.fullName}
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500/50 rounded-xl px-4 py-2.5 text-white text-sm placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-red-500/20 transition-all"
              />
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}
                className="flex-1 py-2.5 rounded-xl border border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-700 transition-all text-sm">
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirm !== authUser?.fullName}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold transition-all text-sm disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
