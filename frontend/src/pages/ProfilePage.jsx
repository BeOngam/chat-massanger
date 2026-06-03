import { useState, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import {
  Camera,
  User,
  Mail,
  Calendar,
  Shield,
  Zap,
  Edit3,
  CheckCircle,
  Loader2,
} from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  const joinDate = authUser?.createdAt
    ? new Date(authUser.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black pt-20 pb-10 relative overflow-hidden">
      
      {/* Background dot pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, yellow 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-32 left-10 w-72 h-72 bg-yellow-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 relative z-10 space-y-6">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
            My Profile
            <Zap className="size-6 text-yellow-500 fill-yellow-500" />
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <div className="bg-black/40 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 hover:border-yellow-500/20 transition-colors duration-300">

          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="relative group">
              {/* Glow ring */}
              <div className="absolute -inset-1 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full blur opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
              
              {/* Avatar */}
              <div className="relative size-32 rounded-full overflow-hidden border-2 border-zinc-700 group-hover:border-yellow-500/50 transition-colors duration-300">
                <img
                  src={selectedImg || authUser?.profilePic || "/avatar.png"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Camera className="size-6 text-yellow-500" />
                </div>
              </div>

              {/* Upload Button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUpdatingProfile}
                className="absolute -bottom-1 -right-1 size-9 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20 hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed border-2 border-black"
              >
                {isUpdatingProfile ? (
                  <Loader2 className="size-4 text-black animate-spin" />
                ) : (
                  <Edit3 className="size-4 text-black" />
                )}
              </button>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>

            {/* Name & Status */}
            <div className="text-center">
              <h2 className="text-xl font-bold text-white">{authUser?.fullName}</h2>
              <div className="flex items-center justify-center gap-1.5 mt-1">
                <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-zinc-400">Online</span>
              </div>
            </div>

            {isUpdatingProfile && (
              <p className="text-xs text-yellow-500 flex items-center gap-1">
                <Loader2 className="size-3 animate-spin" />
                Uploading photo...
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent mb-8" />

          {/* Info Fields */}
          <div className="space-y-4">

            {/* Full Name */}
            <div className="group">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 block">
                Full Name
              </label>
              <div className="flex items-center gap-3 px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 rounded-xl group-hover:border-zinc-600 transition-colors">
                <User className="size-4 text-yellow-500 shrink-0" />
                <span className="text-white text-sm">{authUser?.fullName}</span>
              </div>
            </div>

            {/* Email */}
            <div className="group">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 block">
                Email Address
              </label>
              <div className="flex items-center gap-3 px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 rounded-xl group-hover:border-zinc-600 transition-colors">
                <Mail className="size-4 text-yellow-500 shrink-0" />
                <span className="text-white text-sm">{authUser?.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Account Info Card */}
        <div className="bg-black/40 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 hover:border-yellow-500/20 transition-colors duration-300">
          <h3 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
            <Shield className="size-4 text-yellow-500" />
            Account Information
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2.5 border-b border-zinc-800/80">
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <Calendar className="size-4" />
                Member Since
              </div>
              <span className="text-zinc-300 text-sm font-medium">{joinDate}</span>
            </div>

            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <CheckCircle className="size-4" />
                Account Status
              </div>
              <span className="flex items-center gap-1.5 text-sm font-medium text-green-400">
                <div className="size-1.5 rounded-full bg-green-400 animate-pulse" />
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto rounded-full" />
      </div>
    </div>
  );
};

export default ProfilePage;
