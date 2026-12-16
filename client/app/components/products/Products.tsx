'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import './Products.scss'
import { baseUrl } from '@/app/utility'
import { useProducts } from '@/app/hooks/useProducts'
import ProductSkeleton from '@/app/skeleton/productsSkeleton/ProductsSkeleton'
import Link from 'next/link'

const SKELETON_COUNT = 4

export default function Products() {
  const { items, loading } = useProducts()



  return (
    <section className="products">
      <div className="container">
        <h2>Best selling products</h2>

        <div className="slider-box">
          <button className="prev" aria-label="Previous products">
            &lsaquo;
          </button>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: '.products .prev',
              nextEl: '.products .next'
            }}
            breakpointsBase="container"
            slidesPerView={1}
            spaceBetween={14}
            breakpoints={{
              451: { slidesPerView: 2, spaceBetween: 18 },
              751: { slidesPerView: 3, spaceBetween: 24 },
              1001: { slidesPerView: 4, spaceBetween: 37 }
            }}
          >
            {loading
              ? Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <ProductSkeleton />
                  </SwiperSlide>
                ))
              : items.map(elem => (
                  <SwiperSlide key={elem.id}>
                    <Link href={`/${elem.id}`} className="item">
                      <img src={`${baseUrl}${elem.img}`} alt={elem.name} loading='lazy' />

                      <div className="box">
                        <h3>{elem.name}</h3>

                        <div className="meta">
                          <span className="price">${elem.price}</span>
                          <span className="volume">{elem.volume}ml</span>
                        </div>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
          </Swiper>

          <button className="next" aria-label="Next products">
            &rsaquo;
          </button>
        </div>
      </div>
    </section>
  )
}