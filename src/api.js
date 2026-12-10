import { addDoc, collection, doc, getDoc, getDocs, serverTimestamp, setDoc, updateDoc } from "firebase/firestore"
import { db } from "./firebase"
import { deleteImage } from "./utils/cloudinaryUtils"

export const getCategories = async () => {
    try {
        const result = await getDocs(collection(db, "categories"))
        if(!result.empty) {
            const categList = result.docs.map(doc => ({id: doc.id, ...doc.data()}))
            return categList
        }
    } catch (error) {
        console.log(error.code)
        console.log(error.message)
    }
}

export const SaveUsers = async (user) => {
    const user_reference = doc(db, "users", user.uid)
    const valid_user_doc = await getDoc(user_reference)
    if (!valid_user_doc.exists()){
        await setDoc(user_reference, {
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            role: "user",
            createdAt: serverTimestamp()
        })
    }
}

export const getConditions = async () => {
    try {
        const result = await getDocs(collection(db, "condition"))
        if(!result.empty) {
            const conditionList = result.docs.map(doc => ({id: doc.id, ...doc.data()}))
            return conditionList
        }
    } catch (error) {
        console.log(error.code)
        console.log(error.message)
    }
}

export const addProduct = async (product) => {
    await addDoc(collection(db, "products"), {...product, createdAt: serverTimestamp()})
}

// avatar frissítése: az "avatars" gyűjteményben tároljuk a fotó public_id-ját,
// hogy csere esetén a régi fotót törölni lehessen a Cloudinaryból
export const updateAvatar = async (uid, public_id) => {
  let oldPublicId=null
  try {
    const docRef = doc(db, "avatars", uid);
    const docSnap = await getDoc(docRef);
    // Ha nincs dokumentum → új készítése
    if (!docSnap.exists()) {
      await setDoc(docRef, {uid,public_id});
    }else{
      oldPublicId=docSnap.data().public_id;
      await updateDoc(docRef, {public_id});
    }
    if(oldPublicId) await deleteImage(oldPublicId)
  } catch (error) {
    console.error("Avatar frissítési hiba:", error);
    throw error;
  }
};
