'use client'
import React, { ReactNode, useEffect, useState } from 'react'
import { AuthContext, baseUrl, User } from './utility'

export default function AuthProvider({children}: {children: ReactNode}) {
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        (async () => {

            try {
                let response = await fetch(`${baseUrl}/auth/me`,{
                    credentials: 'include'
                })
    
                if(response.status === 401){
                    const refreshResponse = await fetch(`${baseUrl}/auth/refresh`,{
                        method: 'POST',
                        credentials: 'include'
                    })
    
                    if(refreshResponse.ok){
                        response = await fetch(`${baseUrl}/auth/me`, {
                            credentials: 'include'
                        })
                    }
                }
                if(response.ok){
                    const data: User = await response.json()
                    setUser(data)
                }
                else{
                    setUser(null)
                }
                
            } catch (error) {
                console.error('Failed to load user', error);
            }
            finally{
                    setLoading(false)
            }
        })()
    },[user, loading])

  return (
    <AuthContext.Provider value={{loading, user, setUser}}>
      {children}
    </AuthContext.Provider>
  )
}
