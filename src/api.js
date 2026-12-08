import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "./firebase"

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
    const user_reference = doc(db, "user", user.uid)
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