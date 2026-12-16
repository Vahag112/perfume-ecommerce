'use client'

import { useContext } from 'react'
import Header from '../header/Header'
import { AuthContext } from '../../utility'
import './AuthWrapper.scss'
import Footer from '../footer/Footer'

export default function AuthWrapper({ children }: { children: React.ReactNode }) {

    const { loading } = useContext(AuthContext)

    if (loading) {
        return (
            <div className='loading'>
                <div className='loader'></div>
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <>
            <Header />
            <main>
                {children}
            </main>
            <Footer />
        </>
    )
}