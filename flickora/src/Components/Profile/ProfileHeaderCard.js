import React from "react";
import { useSelector } from "react-redux";
import useProfilePhoto from "../../hooks/useProfilePhoto";
import lang from "../../utils/languageConstants";

const DEFAULT_AVATAR = "https://avatars.githubusercontent.com/u/154526818?v=4";

const ProfileHeaderCard = () => {
  const pageLanguage = useSelector(
    (store) => store.userSetting?.userLanguage || "en"
  );
  const t = lang[pageLanguage] || lang.en;

  const {
    user,
    isEditing,
    photoInput,
    setPhotoInput,
    saving,
    message,
    error,
    fileInputRef,
    toggleEditing,
    handleFileChange,
    handleUrlSubmit,
  } = useProfilePhoto();

  return (
    <section className="rounded-xl bg-[#0e1118]/90 border border-white/10 p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
        {/* Avatar + Edit Icon */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
          <img
            src={user?.photoURL || DEFAULT_AVATAR}
            alt={user?.displayName || t.header.user}
            className="w-full h-full rounded-full object-cover border-2 border-[#24262b] bg-[#141518]"
          />
          <button
            type="button"
            onClick={toggleEditing}
            aria-label="Edit profile photo"
            title="Edit profile photo"
            className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#e85d3f] hover:bg-[#d94e31] text-white border-2 border-[#0e1118] flex items-center justify-center shadow-lg transition cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>
        </div>

        {/* User Info (Username + Email) */}
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#141518] border border-[#24262b] text-[11px] uppercase tracking-wider font-medium text-[#9ca3af]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f]" />
            <span>Account Profile</span>
          </div>
          <h1 className="font-cinema text-2xl sm:text-3xl text-white truncate">
            {user?.displayName || t.header.user}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 break-all">
            {user?.email || "No email available"}
          </p>

          {message && (
            <p className="text-xs text-emerald-400 pt-1">{message}</p>
          )}
          {error && <p className="text-xs text-red-400 pt-1">{error}</p>}
        </div>
      </div>

      {/* Inline Photo Editor */}
      {isEditing && (
        <div className="mt-5 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={saving}
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-md bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs sm:text-sm font-medium text-white transition cursor-pointer disabled:opacity-50 shrink-0"
          >
            {saving ? "Saving..." : "Upload Photo"}
          </button>

          <span className="text-xs text-zinc-500 hidden md:inline">or</span>

          <form
            onSubmit={handleUrlSubmit}
            className="flex-1 flex flex-col sm:flex-row gap-2"
          >
            <input
              type="url"
              value={photoInput}
              onChange={(e) => setPhotoInput(e.target.value)}
              placeholder="Paste an image URL (https://...)"
              className="flex-1 bg-[#141518] text-xs sm:text-sm text-[#f4f4f5] placeholder-[#6b7280] rounded-md px-3.5 py-2 border border-[#24262b] focus:outline-none focus:border-[#4b5563]"
            />
            <button
              type="submit"
              disabled={saving || !photoInput.trim()}
              className="px-4 py-2 rounded-md bg-[#e85d3f] hover:bg-[#d94e31] text-xs sm:text-sm font-semibold text-white transition cursor-pointer disabled:opacity-50"
            >
              Save URL
            </button>
          </form>
        </div>
      )}
    </section>
  );
};

export default ProfileHeaderCard;
