'use client'

import { useContext, useEffect, useState } from 'react'
import { AuthContext, baseUrl } from '@/app/utility'
import { useRouter } from 'next/navigation'

interface DashboardData {
    products: number
    users: number
    orders: number
    pendingOrders: number
}

export default function AdminDashboard() {

    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { user, loading: AuthLoading } = useContext(AuthContext)
    const router = useRouter()


    useEffect(() => {
        if (AuthLoading) {
            return
        }

        if (!user) {
            router.replace('/login')
            return
        }

        if (user.role !== 'ADMIN') {
            throw new Error('This page is only for admins!')
        }

        let cancelled = false;


            (async () => {


                try {
                    const response = await fetch(`${baseUrl}/admin/dashboard`, {
                        credentials: 'include'
                    })

                    if (!response.ok) {
                        throw new Error('Failed to load dashboard')
                    }

                    const result: DashboardData = await response.json()

                    setData(result)

                } catch (error) {
                    setError('Something went wrong')
                } finally {
                    if(!cancelled){

                        setLoading(false)
                    }
                }
            })();


        return () => {
            cancelled = true
        }


    }, [user?.id, user?.role, router, AuthLoading])

    if (loading) return <p>Loading dashboard...</p>

    if (error) return <p>{error}</p>

    if (!data) return null

    return (
        <div className="dashboard">

            <h1>Dashboard</h1>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Total Products</h3>
                    <p>{data.products}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Users</h3>
                    <p>{data.users}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Orders</h3>
                    <p>{data.orders}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Pending Orders</h3>
                    <p>{data.pendingOrders}</p>
                </div>

            </div>

        </div>
    )
}