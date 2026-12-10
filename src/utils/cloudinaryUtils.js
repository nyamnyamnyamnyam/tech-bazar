import axios from "axios";
import imageCompression from "browser-image-compression";
import { deleteDoc, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { convertToBase64 } from "./convertToBase64";

const API_URL = "http://localhost:5000/api/";
// A backend publikálása után (pl. Vercel) az API_URL-t át kell állítani!
//const API_URL="https://techbazar-backend.vercel.app/api/"

//feltöltés:
export const uploadImage = async (file) => {
  try {
    const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 800, useWebWorker: true });
    const base64 = await convertToBase64(compressed);
    const resp = await axios.post(API_URL + "uploadImage", { image: base64 });
    return resp.data; //url, public_id
  } catch (error) {
    console.log("Upload failed:", error);
    return null;
  }
};

// törlés
export const deleteImage = async (public_id) => {
  console.log(public_id);

  try {
    const resp = await axios.post(API_URL + "deleteImage", { public_id });
    console.log("RESP FROM SERVER:", resp.data);
    return resp.data;
  } catch (err) {
    console.log("a fotó törlése nem sikerült...", err);
    return { msg: "Kép törlése sikertelen" };
  }
};

export const deleteAvatar = async (uid) => {
  let publicId = null;
  try {
    const docRef = doc(db, "avatars", uid);
    const docSnap = await getDoc(docRef);
    // Ha nincs dokumentum nincs teendő
    if (!docSnap.exists()) {
      return;
    } else {
      publicId = docSnap.data().public_id;
      await deleteDoc(docRef);
      await deleteImage(publicId);
    }
  } catch (error) {
    console.error("Avatar törlési hiba:", error);
    throw error;
  }
};
