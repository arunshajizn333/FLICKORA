import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../shared/config/firebase";
import { addUser } from "../../auth/state/userSlice";
import { resizeImageToDataUrl } from "../../../shared/lib/imageUtils";

/**
 * Manages profile photo editing state and persistence to Firestore,
 * Firebase Auth (for http/https URLs), and Redux.
 */
const useProfilePhoto = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  const [isEditing, setIsEditing] = useState(false);
  const [photoInput, setPhotoInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const toggleEditing = () => {
    setIsEditing((prev) => !prev);
    setError(null);
    setMessage(null);
  };

  const savePhoto = async (newPhotoUrl) => {
    if (!user?.uid || !newPhotoUrl) return;
    setSaving(true);
    setError(null);
    setMessage(null);

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          email: user.email || "",
          displayName: user.displayName || "",
          photoURL: newPhotoUrl,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      // Firebase Auth photoURL has a length limit; skip for base64 data URLs
      if (auth.currentUser && !newPhotoUrl.startsWith("data:")) {
        await updateProfile(auth.currentUser, { photoURL: newPhotoUrl });
      }

      dispatch(addUser({ ...user, photoURL: newPhotoUrl }));
      setMessage("Profile photo updated.");
      setIsEditing(false);
      setPhotoInput("");
    } catch (err) {
      setError(err?.message || "Failed to update profile photo.");
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const compressedDataUrl = await resizeImageToDataUrl(file);
      await savePhoto(compressedDataUrl);
    } catch (err) {
      setError(err?.message || "Failed to process image.");
    } finally {
      event.target.value = "";
    }
  };

  const handleUrlSubmit = async (event) => {
    event.preventDefault();
    const trimmed = photoInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      setError("Please enter a valid http:// or https:// image URL.");
      return;
    }
    await savePhoto(trimmed);
  };

  return {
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
  };
};

export default useProfilePhoto;
