import React from 'react'
import { menuData } from '../DashboardComponents/DashboardMenu/dashboarddata'


const Menu = () => {
  return (
    <section className="menu mb-4">
      <div className="container p-0">
        <div className="menu__wrapper">

          <div className="menu__tabs w-7/8 mx-auto my-6">
            <ul className="flex justify-between md:max-w-[50vw] md:mx-auto">
              <li id="tab-1" className="tab__nav__link active"><img src="/sub-burger.png" alt="" /><span>BURGERS</span></li>
              <li id="tab-2" className="tab__nav__link"><img src="/sub-pasta.png" alt="" /><span>PASTA</span></li>
              <li id="tab-3" className="tab__nav__link"><img src="/sub-drinks.png" alt="" /><span>DRINKS</span></li>
            </ul>
          </div>
          
          <div className="menu__content relative transition-all ease-in-out duration-100">

            <div id="tab-1-content" className="menu__content__item active">
              {menuData.filter(item => item.category === "burger").map((menuD) => (
                <div className={`menu__item ${menuD.category}`} id="burger-1">
                  <a href="javascript:void(0)" className="img-food"><img src={`${menuD.image}`} alt="" /></a>
                  <div className="menu__item__text">
                    <a href="javascript:void(0)" className="name-food"><h4>{menuD.name}</h4></a>
                    <h3>{menuD.price}</h3>
                    <p>{menuD.description}</p>
                    <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-wrench"></i>SELECT OPTIONS</a>
                  </div>
                </div>
              ))}
              

              {/* <div className="menu__item burger" id="burger-2">
                <a href="javascript:void(0)" className="img-food"><img src="/Turkey-Burgers_01-300x300.webp" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Turkey Burgers</h4></a>
                  <h3>$3.00 - $3.99</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-wrench"></i>SELECT OPTIONS</a>
                </div>
              </div>

              <div className="menu__item burger" id="burger-3">
                <a href="javascript:void(0)" className="img-food"><img src="/The-Texas-Squealer-Burger_01-300x300.png" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>The Texas Squealer Burger</h4></a>
                  <h3>$3.88</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div> */}
            </div>
            <div id="tab-1-content-nav" className="slider__nav__container active">
                <div id="tab-1-slider-nav" className="tns-nav">
                    <div className="tns-nav-buttons" data-nav="0" aria-controls="tns1"><span></span></div>
                    <div className="tns-nav-buttons" data-nav="1" aria-controls="tns1"><span></span></div>
                </div>
            </div>
            
            {/* <div id="tab-2-content" className="menu__content__item md:ml-8 md:w-full">
              <div className="menu__item pasta" id="pasta-1">
                <a href="javascript:void(0)" className="img-food"><img src="/pasta2_01-300x300.webp" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Pasta Neo</h4></a>
                  <h3>$15.00</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div>

              <div className="menu__item pasta" id="pasta-2">
                <a href="javascript:void(0)" className="img-food"><img src="/pasta4_01-300x300.png" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Pasta Italy</h4></a>
                  <h3>$12.00</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div>
            </div>
            
            <div id="tab-3-content" className="menu__content__item">
              <div className="menu__item drink" id="drink-1">
                <a href="javascript:void(0)" className="img-food"><img src="/Orange-juice-300x300.webp" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Orange Juice</h4></a>
                  <h3>$1.88</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div>

              <div className="menu__item drink" id="drink-2">
                <a href="javascript:void(0)" className="img-food"><img src="/cola_01-300x300.webp" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Cola</h4></a>
                  <h3>$1.33</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div>

              <div className="menu__item drink" id="drink-3">
                <a href="javascript:void(0)" className="img-food"><img src="/banana-juice_01-300x300.webp" alt="" /></a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food"><h4>Banana Juice</h4></a>
                  <h3>$1.50</h3>
                  <p>Pork, jowl salami andouille porchetta shankle chuck brisket ham hock...</p>
                  <a href="" className="btn bg--primary add-to-cart menu"><i className="fa-solid fa-cart-shopping"></i>ADD TO CART</a>
                </div>
              </div>
            </div>
            <div id="tab-3-content-nav" className="slider__nav__container">
              <div id="tab-3-slider-nav" className="tns-nav">
                  <div className="tns-nav-buttons" data-nav="0" aria-controls="tns1"><span></span></div>
                  <div className="tns-nav-buttons" data-nav="1" aria-controls="tns1"><span></span></div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
    
  )
  
}

export default Menu