'use client'

import { useParams, useRouter } from 'next/navigation'
import { useContext, useEffect, useState } from 'react'
import { AuthContext, baseUrl } from '../../utility'
import './OrderSuccess.scss'
import { Order } from '@/app/types/order.type'



export default function OrderSuccess() {
    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const { user, loading } = useContext(AuthContext)

    const [order, setOrder] = useState<Order | null>(null)
    const [error, setError] = useState('')
    const [fetching, setFetching] = useState(true)

    useEffect(() => {
        if (loading) return

        if (!user) {
            router.replace('/login')
            return
        }


        // setFetching(true)
        setError('')
        // setOrder(null)

        const controller = new AbortController()

        async function getOrder() {
            try {
                const response = await fetch(`${baseUrl}/orders/${id}`, {
                    credentials: 'include',
                    signal: controller.signal
                })

                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error('Order not found')
                    }

                    throw new Error('Something went wrong. Please try again.')
                }

                const data = await response.json()
                setOrder(data)
            } catch (error) {
                if (error instanceof Error && error.name !== 'AbortError') {
                    setError(error.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setFetching(false)
                }
            }
        }

        getOrder()

        return () => controller.abort()
    }, [id, user, loading, router])


    
    if (loading || fetching) {
        return (
            <section className="order_page center_state">
                <div className="state_box">
                    <div className="spinner"></div>
                    <p>Loading order...</p>
                </div>
            </section>
        )
    }


    if (error || !order) {
        return (
            <section className="order_page center_state">
                <div className="state_box">
                    <p>{error || 'Order not found'}</p>
                    <button
                        type="button"
                        onClick={() => router.push('/shop')}
                    >
                        Back to Shop
                    </button>
                </div>
            </section>
        )
    }

    return (
        <section className="order_page">
            <div className="container">
                <div className="summary_box">
                    <div className="icon_wrap">
                        <div className="pulse"></div>
                        <div className="check_badge">
                            <svg viewBox="0 0 52 52">
                                <circle
                                    className="circle_anim"
                                    cx="26"
                                    cy="26"
                                    r="25"
                                    fill="none"
                                />
                                <path
                                    className="check_anim"
                                    fill="none"
                                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                                />
                            </svg>
                        </div>
                    </div>

                    <h1 className="appear d1">Thank you for your order!</h1>
                    <p className="appear d2">Your order has been successfully placed.</p>

                    <div className="line appear d2"></div>

                    <div className="info_list">
                        <div className="row appear d3">
                            <span>Order ID</span>
                            <p className="order_code">#{order.id}</p>
                        </div>

                        <div className="row appear d4">
                            <span>Order Status</span>
                            <p className="status_pill">{order.status.replaceAll('_', ' ').toLowerCase()}</p>
                        </div>

                        <div className="row appear d5">
                            <span>Payment Status</span>
                            <p>{order.paymentStatus.toLowerCase()}</p>
                        </div>

                        <div className="row appear d6">
                            <span>Payment Method</span>
                            <p>
                                {order.paymentMethod === 'CASH_ON_DELIVERY'
                                    ? 'Cash on Delivery'
                                    : 'Card Payment'}
                            </p>
                        </div>

                        <div className="row appear d7">
                            <span>Order Date</span>
                            <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                    </div>
                </div>

                <div className="details_wrap">
                    <div className="panel appear d4">
                        <div className="panel_top">
                            <h2>Ordered Products</h2>
                            <span>{order.orderItems.length} item(s)</span>
                        </div>

                        <div className="items">
                            {order.orderItems.map((item) => (
                                <div className="item" key={item.id}>
                                    <img
                                        src={`${baseUrl}${item.productImage}`}
                                        alt={item.productName}
                                    />

                                    <div>
                                        <h3>{item.productName}</h3>
                                        <p>{item.volume}ml • Qty: {item.quantity}</p>
                                        <span>${item.unitPrice} each</span>
                                    </div>

                                    <p className="price">
                                        ${(item.unitPrice * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="total_bar">
                            <span>Total Amount</span>
                            <h2>${order.totalAmount}</h2>
                        </div>
                    </div>

                    <div className="panel appear d6">
                        <div className="panel_top">
                            <h2>Delivery Information</h2>
                        </div>

                        <div className="info_list">
                            <div className="row">
                                <span>Name</span>
                                <p>{order.customerName}</p>
                            </div>

                            <div className="row">
                                <span>Phone</span>
                                <p>{order.phone}</p>
                            </div>

                            <div className="row">
                                <span>City</span>
                                <p>{order.city}</p>
                            </div>

                            <div className="row">
                                <span>Address</span>
                                <p>{order.address}</p>
                            </div>

                            {order.comment && (
                                <div className="row note_row">
                                    <span>Comment</span>
                                    <p>{order.comment}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="btn_wrap appear d7">
                    <button
                        type="button"
                        onClick={() => router.push('/shop')}
                    >
                        <span>Continue Shopping</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    )
}