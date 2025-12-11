import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import '../css/Skeleton.css'

function AnimeCardSkeleton() {
    return (
        <div className="skeleton-container">
            <div className="anime-card-skeleton">
                <Skeleton className='image-holder' />
                <div className="info-holder">
                    <Skeleton className='details-holder' />
                    <Skeleton className='favorite-holder' />
                </div>
            </div>
        </div>
    );
}

export default AnimeCardSkeleton;