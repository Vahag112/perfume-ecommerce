import './ProductsSkeleton.scss'

export default function ProductSkeleton() {
    return (
        <div className="item skeleton">
            <div className="skeleton-img"></div>

            <div className="box">
                <div className="skeleton-title"></div>

                <div className="meta">
                    <div className="skeleton-price"></div>
                    <div className="skeleton-volume"></div>
                </div>
            </div>
        </div>
    )
}