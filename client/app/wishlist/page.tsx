'use client'
import { useContext, useEffect, useState } from 'react'
import './WishList.scss'
import { AuthContext, baseUrl } from '../utility'
import { ProductType } from '../types/product.type'
import { useRouter } from 'next/navigation'
import { RiDeleteBinLine } from 'react-icons/ri'
import WishListSkeleton from '../skeleton/wishListSkeleton/WishListSkeleton'

type WishlistItem = {
    id: string
    userId: string
    productId: string
    product: ProductType
}

export default function WishList() {
    const [list, setList] = useState<WishlistItem[]>([])
    const [loading, setLoading] = useState(true)
    const { user, loading: authLoading } = useContext(AuthContext)
    const router = useRouter()

    useEffect(() => {
        if (authLoading) {
            return
        }

        if (!user) {
            router.replace('/login')
            return
        }

    

        (
            async () => {

                try {
                    const response = await fetch(`${baseUrl}/wishlist`, {
                        credentials: 'include'
                    })

                    if (response.ok) {
                        const data = await response.json()
                        setList(data)
                    }
                    else {
                        alert(`${response.status}: ${response.statusText}`)
                    }

                } catch (error) {
                    console.error(error);
                }
                finally {
                    setLoading(false)
                }
            }
        )()
    }, [user, authLoading, router, loading])


    async function deleteWishItem(id: string) {
        const response = await fetch(`${baseUrl}/wishlist/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        })
        if (response.ok) {
            setList(list => list.filter(elm => elm.product.id !== id))
        } else {
            alert(`${response.status}: ${response.statusText}`)
        }
    }





    if (loading) {
        return <WishListSkeleton />
    }

    return (

        <section className='wishList'>
            <div className="container">
                {
                    list.map(elem => (
                        <div onClick={() => {
                            router.push(`/${elem.product.id}`)
                        }} className="item" key={elem.id}>
                            <div className="content1">
                                <img src={`${baseUrl}${elem.product.img}`} alt="" />
                                <div className="box">
                                    <h3>{elem.product.name}</h3>
                                    <p className='volume'>{elem.product.volume}ml</p>
                                    <p className='price'>${elem.product.price}</p>
                                    <span>In Stock</span>
                                </div>
                            </div>
                            <div className="content2" onClick={(e) => {
                                e.stopPropagation()
                            }}>
                                <button className='addBtn' type='button'>Add to Cart</button>
                                <button onClick={() => {
                                    deleteWishItem(elem.product.id)
                                }} className='removeBtn' type='button'>
                                    <RiDeleteBinLine />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}
