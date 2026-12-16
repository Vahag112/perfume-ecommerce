'use client'

import { BsChevronDown } from 'react-icons/bs'
import './allProducts.scss'
import { FaChevronLeft, FaChevronRight, FaRegStar, FaStar } from 'react-icons/fa6'
import { useProducts } from '@/app/hooks/useProducts'
import { baseUrl } from '@/app/utility'
import ProductSkeleton from '@/app/skeleton/productsSkeleton/ProductsSkeleton' 
import Link from 'next/link'


export default function Products() {
  const { items, loading } = useProducts()


  return (
    <section className='bestSelling'>
      <div className="container">
        <span className='breadcrumb-active'>
          Home / Products
        </span>

        <h2>Best Selling Products</h2>
        <div className="filter">
          <ul>
            <li>Filter by</li>
            <li>Collections<BsChevronDown /></li>
            <li>Fragrance Families<BsChevronDown /></li>
            <li>Gender<BsChevronDown /></li>
            <li>Occasions<BsChevronDown /></li>
          </ul>

          <span>Sort by<BsChevronDown /></span>
        </div>

        <div className="content">


          {
            loading ? Array.from({length: 12}).map((_, index) => (
              <ProductSkeleton key={index} />
            )) :
              items.map(elem => {
                return (
                  <Link href={`/${elem.id}`} className="item" key={elem.id}>
                    <img src={`${baseUrl}${elem.img}`} alt={elem.name} />
                    <h3>{elem.name}</h3>
                    <div className="box">
                      <p>${elem.price}</p>
                      <span>{elem.volume}ml</span>
                    </div>
                  </Link>
                )
              })
          }
        </div>

        <div className="detal">
          <FaChevronLeft />
          <p>Page 1 of 4</p>
          <FaChevronRight />
        </div>
      </div>
    </section>
  )
}
