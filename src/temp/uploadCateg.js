import { addDoc, collection } from "firebase/firestore"
import {categories } from "./categories.js"
import { db } from "../firebase.js"

export const uploadCateg = async () => {
    try {
        for(const category of categories){
            await addDoc(collection(db, "categories"), category)
        }
        console.log("Sikeresen feltöltve")
    } catch (error) {
        console.log(error)
    }
}