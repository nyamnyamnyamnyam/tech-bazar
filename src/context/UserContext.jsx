import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { useEffect } from 'react'
import { useState } from 'react'

export const UserContext = createContext()

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null)
   
    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentuser) => setUser(currentuser))
    
      return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }


    return (
        <div>
            <UserContext.Provider value={{user, logoutUser, isLoggedIn:!! user}}>
                {children}
            </UserContext.Provider>
        </div>


    )
}

