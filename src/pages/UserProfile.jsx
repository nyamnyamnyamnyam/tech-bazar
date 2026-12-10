import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { UserContext } from "../context/UserContext";
import { deleteAvatar } from "../utils/cloudinaryUtils";

const UserProfile = () => {
  const { user, updateUser, deleteAccount, msg, setMsg } = useContext(UserContext);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // üzenetek megjelenítése
  useEffect(() => {
    if (!msg) return;
    if (msg.err) Swal.fire({ icon: "error", title: "Hiba", text: msg.err });
    else if (msg.updateProfile) Swal.fire({ icon: "success", title: msg.updateProfile });
    else if (msg.deleteAccount) Swal.fire({ icon: "success", title: msg.deleteAccount });
    setMsg(null);
  }, [msg, setMsg]);

  // kijelentkezett felhasználó nem láthatja az oldalt
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!file) {
      setLoading(false);
      setMsg({ err: "Válassz ki egy képet!" });
      return;
    }
    try {
      await updateUser(file);
      setFile(null);
      e.target.reset();
    } catch (err) {
      console.error("Hiba a profil frissítése során:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Biztosan törölni szeretnéd a fiókodat?")) {
      try {
        await deleteAvatar(user.uid);
        const ok = await deleteAccount();
        if (ok) navigate("/");
      } catch (err) {
        setMsg({ err: err.message });
      }
    }
  };

  if (!user) return null;

  return (
    <div className="flex flex-col items-center py-8 text-gray-950">
      <h1 className="text-2xl font-bold mb-4">Profil módosítása</h1>
      <p className="font-semibold">Felhasználó név: {user.displayName}</p>
      <p>Email cím: {user.email}</p>
      {user.photoURL && (
        <div className="w-20 h-20 rounded-full overflow-hidden my-3">
          <img
            src={user.photoURL}
            alt="avatar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="card bg-white shadow-md p-6 w-full max-w-sm mt-4"
      >
        <fieldset className="fieldset">
          <label className="label text-gray-950" htmlFor="avatar">
            Új profilkép
          </label>
          <input
            id="avatar"
            type="file"
            accept="image/*"
            className="file-input bg-white text-gray-950 w-full"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </fieldset>
        <button type="submit" className="btn btn-black mt-4" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm"></span>}
          Profil frissítése
        </button>
      </form>

      <button
        type="button"
        className="btn btn-error mt-4"
        onClick={handleDelete}
        disabled={loading}
      >
        Fiók törlése
      </button>
    </div>
  );
};

export default UserProfile;
