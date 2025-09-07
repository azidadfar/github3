import './Banner.css'
import Baner from "./image/banner2.png"
function Banner(){
    return(
        <div>
        <div className='banner-img'>
            <div className='banner-text'>
                <h1>Australia</h1>
                <h6>Pixel perfect design with awesomen contents </h6>
            </div>
            <div>
                <a href='#' className="banner-link"><span>Explore Now</span></a>

            </div>
        </div>
    </div>
    )
}

export default Banner;