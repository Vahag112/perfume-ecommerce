'use client'

import { useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuthContext, baseUrl } from '../utility'
import { ProductType } from '../types/product.type'
import './Checkout.scss'

type CartItem = {
    id: string
    userId: string
    productId: string
    product: ProductType
    quantity: number
}

type PaymentMethod = 'CASH_ON_DELIVERY' | 'CARD'

type CheckoutForm = {
    customerName: string
    phone: string
    address: string
    city: string
    comment: string
    paymentMethod: PaymentMethod
}

export default function Checkout() {
    const router = useRouter()
    const { user, loading } = useContext(AuthContext)

    const [cartList, setCartList] = useState<CartItem[]>([])
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')

    const [form, setForm] = useState<CheckoutForm>({
        customerName: '',
        phone: '',
        address: '',
        city: '',
        comment: '',
        paymentMethod: 'CASH_ON_DELIVERY'
    })

    useEffect(() => {
        if (loading) return

        if (!user) {
            router.replace('/login')
            return
        }

        const controller = new AbortController()

        async function getCart() {
            try {
                const response = await fetch(`${baseUrl}/cart`, {
                    credentials: 'include',
                    signal: controller.signal
                })

                if (!response.ok) {
                    throw new Error('Failed to load cart')
                }

                const data = await response.json()

                if (data.length === 0) {
                    router.replace('/cart')
                    return
                }

                setCartList(data)

            } catch (error) {
                if (error instanceof Error && error.name !== 'AbortError') {
                    console.error(error)
                }
            }
        }

        getCart()

        return () => controller.abort()

    }, [user, loading, router])


    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target

        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }


    const total = cartList.reduce((acc, item) => {
        return acc + item.product.price * item.quantity
    }, 0)


    async function createOrder(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        setSubmitting(true)
        setError('')

        try {
            const response = await fetch(`${baseUrl}/orders`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    Array.isArray(data.message)
                        ? data.message.join(', ')
                        : data.message || 'Something went wrong'
                )
            }

            router.push(`/order-success/${data.id}`)

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        } finally {
            setSubmitting(false)
        }
    }





    return (
        <section className="checkout">
            <div className="container">

                <h1>Checkout</h1>

                <div className="checkout_content">

                    <form onSubmit={createOrder}>

                        <h2>Delivery Information</h2>

                        <input
                            type="text"
                            name="customerName"
                            placeholder="Full Name"
                            value={form.customerName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="+374..."
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={form.city}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            value={form.address}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="comment"
                            placeholder="Additional comment (optional)"
                            value={form.comment}
                            onChange={handleChange}
                        />


                        <h2>Payment Method</h2>
                        <div className="box">
                            <label>
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="CASH_ON_DELIVERY"
                                    checked={form.paymentMethod === 'CASH_ON_DELIVERY'}
                                    onChange={handleChange}
                                />
                                Cash on Delivery
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="CARD"
                                    checked={form.paymentMethod === 'CARD'}
                                    onChange={handleChange}
                                />
                                Card Payment
                            </label>

                        </div>

                        {form.paymentMethod === 'CARD' && (
                            <div className="card_numbers">
                                {[0, 1, 2, 3].map((index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={4}
                                    />
                                ))}
                            </div>
                        )}

                        {error && <p className="error">{error}</p>}

                        <button type="submit" disabled={submitting}>
                            {submitting ? 'Processing...' : 'Place Order'}
                        </button>

                    </form>


                    <div className="order_summary">

                        <h2>Your Order</h2>

                        <div className="summary_total">
                            <h3>Total: ${total}</h3>
                        </div>

                        <div className="summary_items">

                            {cartList.map(item => (
                                <div className="summary_item" key={item.id}>

                                    <img
                                        src={`${baseUrl}${item.product.img}`}
                                        alt={item.product.name}
                                    />

                                    <div className="box">
                                        <h3>{item.product.name}</h3>

                                        <div className="meta">
                                            <span className="price">${item.product.price}</span>
                                            <span className="volume">{item.product.volume}ml</span>
                                        </div>
                                        <span className="quantity">quantity: {item.quantity}</span>
                                    </div>

                                </div>
                            ))}

                        </div>



                    </div>

                </div>

            </div>
        </section>
    )
}