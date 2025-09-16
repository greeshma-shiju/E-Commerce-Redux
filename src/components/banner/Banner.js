import Banner1 from '../../assets/images/banner01.webp';
import Banner2 from '../../assets/images/banner02.webp';
import Banner3 from '../../assets/images/banner03.webp';
function Banner() {
    return ( 
         <div  id="carouselExample"className="carousel slide ">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={Banner1}className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={Banner2} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={Banner3} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
     );
}

export default Banner;