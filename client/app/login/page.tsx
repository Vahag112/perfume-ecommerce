'use client'
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { LuEyeClosed } from "react-icons/lu";


import './Login.scss'
import { FormEvent, useContext, useState } from "react";
import { AuthContext, baseUrl } from "../utility";
import { useRouter } from "next/navigation";



export default function Login() {

    const [see, setSee] = useState(false)
    const [u, setU] = useState('')
    const [p, setP] = useState('')
    const router = useRouter()
    const {setUser} = useContext(AuthContext)

    async function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        try {
            const response = await fetch(`${baseUrl}/auth/login`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: u,
                    password: p
                })
            })
    
            if(response.ok){
                const data = await response.json()
                setUser(data)
                router.push('/')
            }
    
            else{
                alert(`${response.status}: ${response.statusText}`)
            }
            
        } catch (error) {
            console.error(error);
            
        }

    }


    return (
        <section className='login'>
            <div className="container">
                <div className="content">
                    <h2>Log In</h2>
                    <form onSubmit={handleFormSubmit}>
                        <div className="input">
                            <input type="text" placeholder="username" value={u} onChange={(ev) => setU(ev.target.value)} />
                        </div>
                        <div className="input" >
                            <input type={see ? 'text' : 'password'} placeholder="password" value={p} onChange={(ev) => setP(ev.target.value)} />

                            {see ? (

                                <LuEyeClosed
                                    onClick={() => setSee(prev => !prev)}
                                />
                            ) : (
                                <MdOutlineRemoveRedEye
                                    onClick={() => setSee(prev => !prev)}
                                />
                            )}
                        </div>

                        <button>
                            Log In
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
