import './Collections.scss'

const collections = [
    [
        { img: '/images/collect1.png', title: 'Designer Delights Collection' },
        { img: '/images/collect2.png', title: 'Travel Essentials Collection' }
    ],
    [
        { img: '/images/collect3.png', title: 'Special Occasions Collection' },
        { img: '/images/collect4.png', title: 'Seasonal Sensations Collection' }
    ],
    [
        { img: '/images/collect5.png', title: 'Vintage Treasures Collection' },
        { img: '/images/collect6.png', title: 'Limited Edition Treasures' },
        { img: '/images/collect7.png', title: 'Modern Classics Collection' }
    ]
]

export default function Collections() {

    return (
        <div className="collections">
            <div className="container">
                <h2>Our Collections</h2>

                <div className="content">
                    {collections.map((box, index) => (
                        <div className="box" key={index}>
                            {
                                box.map((item) => (
                                    <div className="item" key={item.img}>
                                        <img src={item.img} alt={item.title} loading='lazy'/>
                                        <span>{item.title}</span>
                                    </div>
                                ))
                            }
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}