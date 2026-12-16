'use client'

import { useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { AuthContext, baseUrl } from '../../utility'
import './MyOrders.scss'
import { Order } from '@/app/types/order.type'



export default function MyOrders() {
  const router = useRouter()
  const { user, loading } = useContext(AuthContext)

  const [orders, setOrders] = useState<Order[]>([])
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (loading) return

    if (!user) {
      router.replace('/login')
      return
    }

    const controller = new AbortController()

    async function getOrders() {
      try {
        const response = await fetch(`${baseUrl}/orders`, {
          credentials: 'include',
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error('Failed to load orders')
        }

        const data = await response.json()
        setOrders(data)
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

    getOrders()

    return () => controller.abort()
  }, [user, loading, router])

  if (loading || fetching) {
    return (
      <section className="my_orders center_state">
        <div className="state_box">
          <div className="spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </section>
    )
  }


  if (error) {
    return (
      <section className="my_orders center_state">
        <div className="state_box">
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="my_orders">
      <div className="container">
        <div className="page_top appear d1">
          <h1>My Orders</h1>
          <span>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span>
        </div>

        {orders.length === 0 ? (
          <div className="empty_box appear d2">
            <h2>You haven&apos;t placed any orders yet.</h2>
            <p>Discover our collection and find your favorite fragrance.</p>

            <Link href="/shop">
              <span>Explore Shop</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="orders_list">
            {orders.map((order, index) => (
              <article
                className="order_card appear"
                style={{ animationDelay: `${0.15 + index * 0.08}s` }}
                key={order.id}
              >
                <div className="card_top">
                  <div>
                    <p>Order ID</p>
                    <h3>#{order.id.slice(0, 8).toUpperCase()}</h3>
                  </div>

                  <div>
                    <p>Order Date</p>
                    <h3>{new Date(order.createdAt).toLocaleDateString()}</h3>
                  </div>

                  <div>
                    <p>Status</p>
                    <span className={`status_badge ${order.status.toLowerCase()}`}>
                      {order.status.replaceAll('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="products_list">
                  {order.orderItems.map((item) => (
                    <div className="product_row" key={item.id}>
                      <img
                        src={`${baseUrl}${item.productImage}`}
                        alt={item.productName}
                      />

                      <div>
                        <h4>{item.productName}</h4>
                        <p>{item.volume} ml • Qty: {item.quantity}</p>
                        <span>${item.unitPrice} each</span>
                      </div>

                      <p className="item_total">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="card_bottom">
                  <div>
                    <p>Payment</p>
                    <span>
                      {order.paymentMethod === 'CASH_ON_DELIVERY'
                        ? 'Cash on Delivery'
                        : 'Card Payment'}
                    </span>
                  </div>

                  <div>
                    <p>Total</p>
                    <strong>${order.totalAmount}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}