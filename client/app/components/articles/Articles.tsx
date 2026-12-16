'use client'
import { useArticles } from '@/app/hooks/useArticles'
import './Articles.scss'
import { baseUrl } from '@/app/utility'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'

export default function Articles() {
    const { articles, loading } = useArticles()

    if(loading){
        return
    }

    return (
        <section className='articles'>
            <div className="container">
                <h2>Latest Articles</h2>
                <div className="slider-box">
                    <button className='prev articles-prev'>&lsaquo;</button>

                    <Swiper
                        className="viewport"
                        modules={[Navigation]}
                        navigation={{
                            prevEl: '.articles-prev',
                            nextEl: '.articles-next',
                        }}
                        rewind={true}
                        spaceBetween={23}
                        slidesPerView={1}
                        breakpoints={{
                            650: { slidesPerView: 2 },
                            1100: { slidesPerView: 3 },
                        }}
                    >
                        {articles.map(elem => (
                            <SwiperSlide key={elem.id}>
                                <div className="item">
                                    <img src={`${baseUrl}${elem.img}`} alt="" />
                                    <div className="box">
                                        <div className="texts">
                                            <h3>{elem.title}</h3>
                                            <p>{elem.description}</p>
                                        </div>
                                        <button>Read More</button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button className='next articles-next'>&rsaquo;</button>
                </div>
            </div>
        </section>
    )
}