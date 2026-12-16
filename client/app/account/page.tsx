'use client'
import { useContext, useEffect, useRef, useState } from "react"
import { AuthContext, baseUrl } from "../utility"
import './Account.scss'
import { useRouter } from "next/navigation"

export default function Account() {
  const [loading, setLoading] = useState(false)
  const { user, loading: AuthLoading, setUser } = useContext(AuthContext)
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)


  useEffect(() => {
    if (AuthLoading) {
      return
    }
    if (user === null) {
      router.replace('/login')
    }
  }, [user, AuthLoading, router])



  async function updateAvatar(file: File) {

    const formData = new FormData()

    formData.append('avatar', file)


    try {
      setLoading(true)

      const response = await fetch(`${baseUrl}/users/avatar`, {
        method: 'POST',
        credentials: 'include',
        body: formData
      })
      if (!response.ok) {
        alert(`${response.status}: ${response.statusText}`)
      }

      const updatedUser = await response.json()
      setUser(updatedUser)

    } catch (error) {
      console.error(error);

    }
    finally {
      setLoading(false)
    }

  }


  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]

    if (file) {
      updateAvatar(file)
    }

  }

  return (
    <section className="account">
      <div className="container">

        <h2>My Account</h2>

        <div className="content">

          <div className="avatar_div" onClick={() => fileInputRef.current?.click()} >
            <img
              src={
                user!.avatar
                  ? `${baseUrl}/uploads/avatars/${user!.avatar}`
                  : '/default-avatar.png'
              }
              alt="User avatar"
            />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            hidden
          />
          </div>


          <h3>
            <span>Username:</span> {user!.username}
          </h3>

          <button onClick={() => {
            router.push('/account/orders')
          }}>My Orders</button>
        </div>
      </div>
    </section>

  )

}
