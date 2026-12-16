'use client'
import './WishListSkeleton.scss'

type WishListSkeletonProps = {
    count?: number
}

export default function WishListSkeleton({ count = 3 }: WishListSkeletonProps) {
    return (
        <section className='wishList wishList--loading' aria-busy='true' aria-label='Loading wishlist'>
            <div className='container'>
                {Array.from({ length: count }).map((_, index) => (
                    <div className='item wishList_item wishList_skeleton' key={index}>
                        <div className='content1'>
                            <div className='sk-img shimmer' />

                            <div className='box'>
                                <div className='sk-line sk-title shimmer' />
                                <div className='sk-line sk-volume shimmer' />
                                <div className='sk-line sk-price shimmer' />
                                <div className='sk-line sk-stock shimmer' />
                            </div>
                        </div>

                        <div className='content2'>
                            <div className='sk-btn shimmer' />
                            <div className='sk-remove'>
                                <div className='sk-icon shimmer' />
                                <div className='sk-remove-text shimmer' />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}