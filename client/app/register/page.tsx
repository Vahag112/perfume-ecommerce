'use client'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'
import './Register.scss'
import { baseUrl } from '../utility'
import { MdOutlineRemoveRedEye } from 'react-icons/md'
import { LuEyeClosed } from 'react-icons/lu'

export default function Register() {


    const [see, setSee] = useState(false)
    const [u, setU] = useState('')
    const [p, setP] = useState('')
    const [p2, setP2] = useState('')
    const router = useRouter()


    async function handleFormSubmit(e:FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const response = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: u,
                password: p,
                password2: p2
            })
        })

        if (response.ok) {
            router.push('/')
        }
        else {
            alert(`${response.status}: ${response.statusText}`)
        }

    }
    return (
        <section className='register'>
            <div className="container">
                <div className="content">
                    <h2>Sign Up</h2>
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
                        <div className="input" >
                            <input type={see ? 'text' : 'password'} placeholder="repeat password" value={p2} onChange={(ev) => setP2(ev.target.value)} />

                        </div>



                        <button>
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
