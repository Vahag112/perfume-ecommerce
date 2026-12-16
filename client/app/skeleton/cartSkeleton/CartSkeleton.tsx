import './CartSkeleton.scss'


export default function CartSkeleton() {
  return (
    <section className='cart'>
          <div className="container">
            <div className="skeleton skeleton-total"></div>
            <div className="skeleton skeleton-btn"></div>
    
            {[1, 2, 3].map((n) => (
              <div className="item skeleton-item" key={n}>
                <div className="content1">
                  <div className="skeleton skeleton-img"></div>
                  <div className="box">
                    <div className="skeleton skeleton-title"></div>
                    <div className="skeleton skeleton-volume"></div>
                    <div className="skeleton skeleton-price"></div>
                    <div className="skeleton skeleton-count"></div>
                  </div>
                </div>
                <div className="content2">
                  <div className="skeleton skeleton-remove"></div>
                </div>
              </div>
            ))}
          </div>
        </section>
  )
}
