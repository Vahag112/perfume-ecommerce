'use client'

import { ProductType } from "@/app/types/product.type"
import { baseUrl } from "@/app/utility"
import './Product.scss'
import { useState } from "react"
import { useAddToCart } from "@/app/hooks/useAddToCart"


export default function Product({ product }: { product: ProductType }) {
  const [isWishlisted, setIsWishlisted] = useState(product.isWishlisted ?? false)
  const [loading, setLoading] = useState(false)
  const {addToCart} = useAddToCart()

  async function toggleWishList(id: string) {
    if (loading) return
    setLoading(true)

    const next = !isWishlisted
    setIsWishlisted(next) // UI-ը փոխվում է անմիջապես

    try {
      const response = await fetch(`${baseUrl}/wishlist/${id}`, {
        method: next ? 'POST' : 'DELETE',
        credentials: 'include',
      })

      if (!response.ok) throw new Error(response.statusText)
    } catch (err) {
      console.log(err)
      setIsWishlisted(!next) // սխալի դեպքում հետ
    } finally {
      setLoading(false)
    }
  }

    const handleAddToCart = async () => {
    try {
      await addToCart(product.id)
      console.log('product added');
      
    } catch (error) {
      console.error(error);
      
    }
  }
  
  

  return (
    <div className="product">
      <div className="container">
        <img src={`${baseUrl}${product.img}`} alt="" className="main_img" />



        <div className="content">
          <h2>{product.name}</h2>
          <p className="desc">{product.description}</p>
          <span className="reviews">({product.reviews_count}) Reviews and Ratings</span>
          <div className="box">
            <img src={`${baseUrl}${product.img}`} alt="" className="img2" />
            <p>{product.volume}ml</p>
          </div>
          <p className="price">$ {product.price}.00</p>


          
          <div className="detail">
            <div className="item">
              <span className="qtk">Qty</span>
              <div className="count">
                <span className="decrement">-</span>
                <span className="num">1</span>
                <span className="increment">+</span>
              </div>
            </div>

            <div className="wish_list">
              <p >Whish list</p>
              <button className={isWishlisted ? 'added' : ''} onClick={() => {
                toggleWishList(product.id)
              }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill={isWishlisted ? 'white' : 'none'}
                  stroke="white"
                  strokeWidth="2"
                >
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg></button>
            </div>
              

          <button className="addBtn" onClick={() => {
            handleAddToCart()
          }}>Add to Bag</button>
          </div>

        </div>



      </div>
    </div>
  )
}
