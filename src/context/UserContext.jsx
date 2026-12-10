import { deleteUser, GoogleAuthProvider, onAuthStateChanged, reauthenticateWithPopup, signOut, updateProfile } from 'firebase/auth'
import React from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { SaveUsers, updateAvatar } from '../api'
import { useEffect } from 'react'
import { useState } from 'react'
import { uploadImage } from '../utils/cloudinaryUtils'

export const UserContext = createContext()

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [msg, setMsg] = useState(null)

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
        setUser(currentuser)
        // Minden bejelentkezett usert mentünk Firestore-ba (ha még nincs ott),
        // akkor is, ha a munkamenet egy korábbi bejelentkezésből maradt meg.
        if (currentuser) {
          SaveUsers(currentuser).catch((error) =>
            console.error('Felhasználó mentése sikertelen:', error.code, error.message)
          )
        }
      })

      return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }

    // profilkép módosítása
    const updateUser = async (file) => {
        try {
            const uploadresult = await uploadImage(file)
            console.log(uploadresult);

            if (uploadresult?.url) {
                await updateProfile(auth.currentUser, {photoURL: uploadresult.url})
                //el kell tárolni az avatar public_id-t is hogy ki lehessen törölni a Cloudinaryból
                await updateAvatar(auth.currentUser.uid, uploadresult.public_id)
                setUser({...auth.currentUser}) // frissíti a lokális user state-et
                setMsg(null)
                setMsg({updateProfile: 'Sikeres profil módosítás!'})
            } else {
                setMsg({err: 'A kép feltöltése nem sikerült!'})
            }
        } catch (err) {
            setMsg({err: err.message})
        }
    }

    // fiók törlése
    // Google-fiókkal lépünk be, ezért jelszó helyett újra-hitelesítő popup kell,
    // ha a Firebase friss bejelentkezést kér a törléshez.
    const deleteAccount = async () => {
        try {
            try {
                await deleteUser(auth.currentUser)
            } catch (err) {
                if (err.code !== 'auth/requires-recent-login') throw err
                await reauthenticateWithPopup(auth.currentUser, new GoogleAuthProvider())
                await deleteUser(auth.currentUser)
            }
            setMsg(null)
            setMsg({deleteAccount: 'A fiók sikeresen törölve!'})
            return true
        } catch (err) {
            setMsg({err: err.message})
            return false
        }
    }


    return (
        <div>
            <UserContext.Provider value={{user, logoutUser, isLoggedIn:!! user, updateUser, deleteAccount, msg, setMsg}}>
                {children}
            </UserContext.Provider>
        </div>


    )
}
