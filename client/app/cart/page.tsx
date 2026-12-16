'use client'
import { useRouter } from 'next/navigation'
import './Cart.scss'
import { RiDeleteBinLine } from 'react-icons/ri'
import { AuthContext, baseUrl } from '../utility'
import { useContext, useEffect, useState } from 'react'
import { ProductType } from '../types/product.type'
import CartSkeleton from '../skeleton/cartSkeleton/CartSkeleton'

type CartItem = {
  id: string
  userId: string
  productId: string
  product: ProductType
  quantity: number
}



export default function Cart() {
  const router = useRouter()
  const [cartList, setCartList] = useState<CartItem[]>([])
  const { user, loading: AuthLoading } = useContext(AuthContext)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (AuthLoading) return

    if (!user) {
      router.replace('/login')
      return
    }

    const controller = new AbortController()

    const getCart = async () => {
      try {
        const response = await fetch(`${baseUrl}/cart`, {
          credentials: 'include',
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        setCartList(data)
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error(error)
        }
      } finally {
        setLoading(false)
      }
    }

    getCart()

    return () => controller.abort()
  }, [user, AuthLoading, router])

  async function deleteCartItem(id: string) {
    const response = await fetch(`${baseUrl}/cart/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    })

    if (response.ok) {
      setCartList(cart => cart.filter(item => item.product.id !== id))
    } else {
      alert(`${response.status}: ${response.statusText}`)
    }
  }

  if ( loading ) {
    return <CartSkeleton />
  }

  const total = cartList.reduce((acc, elem) => {
    return acc + Number(elem.product.price) * elem.quantity
  }, 0)

  return (
    <section className='cart'>
      <div className="container">
        <p>Total: ${total.toFixed(2)}</p>

        {cartList.length > 0 && (
          <button
            onClick={() => router.push('/checkout')}
            className='checkout_btn'
          >
            Proceed to Checkout
          </button>
        )}

        {cartList.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          cartList.map(elem => (
            <div
              onClick={() => router.push(`/${elem.product.id}`)}
              className="item"
              key={elem.id}
            >
              <div className="content1">
                <img src={`${baseUrl}${elem.product.img}`} alt={elem.product.name} />
                <div className="box">
                  <h3>{elem.product.name}</h3>
                  <p className='volume'>{elem.product.volume}ml</p>
                  <p className='price'>${elem.product.price}</p>
                  <span>count {elem.quantity}</span>
                </div>
              </div>
              <div
                className="content2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => deleteCartItem(elem.product.id)}
                  className='removeBtn'
                  type='button'
                >
                  <RiDeleteBinLine />
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}