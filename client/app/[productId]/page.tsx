'use client'

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { baseUrl } from "../utility"
import Product from "./components/product/Product"
import type { ProductType } from "../types/product.type"

export default function ProductDetail() {
  const {productId} = useParams<{productId: string}>()
  const [product, setProduct] = useState<ProductType | null>(null)

  useEffect(() => {
    (
      async () => {
          const response = await fetch(`${baseUrl}/products/${productId}`,{
            credentials: 'include'
          })

          if(response.ok){
            const data = await response.json()
            setProduct(data)
          }
          else{
            alert(`${response.status}: ${response.statusText}`)
          }
      }
    )()

  },[productId])


  
  
  
  if(!product){
    return <p>loading</p>
  }


  return (
    <>
      <Product product={product}/>
    </>
  )
}

