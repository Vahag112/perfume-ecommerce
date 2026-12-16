'use client'
import './Special.scss'

const offers = [
{
    title: "Limited Time Offer: 20% OFF on Aqua Serenity Perfume!",
    name: "Aqua Serenity",
    subtitle: "Embrace the Tranquil Tides",
    description: "Immerse yourself in the calming embrace of Aqua Serenity, a captivating fragrance that evokes the essence of water.",
    image: '/images/specialPage.png',
    reversed: false    
},
{
    title: "Limited Time Offer: 25% OFF on Golden Angel Perfume!",
    name: "Golden Angel",
    subtitle: "Unleash Your Divine Glow",
    description: "Indulge in the divine allure of Golden Angel, a fragrance that embodies celestial elegance and radiance.",
    image: '/images/goldenAngel.png',
    reversed: true      
}
];
export default function Special() {
    return (
        <section className='special'>
            <h2>Special Offers</h2>
            {
                offers.map((elem,index) => (
                    <div key={index} className={`box ${elem.reversed ? 'reserved' : ''}`}>
                        <div className="img">
                            <img src={elem.image} alt="" />
                        </div>
                        <div className="content">
                            <h3>{elem.title}</h3>
                            <div className="item">
                                <p>{elem.name} <span>{elem.subtitle}</span></p>
                                <p className='text'>{elem.description}</p>
                            </div>
                            <button>Know More</button>
                        </div>
                    </div>
                ))
            }
        </section>
    )
}
