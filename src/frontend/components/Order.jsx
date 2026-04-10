import React from 'react'

const Order = () => {
  return (
        <section className="order">
      <div className="container">
        <div className="order__wrapper relative grid grid-cols-1 place-content-center gap-4 max-w-[95%] mx-auto
                    md:grid-cols-3 md:gap-0
                    lg:max-w-full">

          <div className="order__step__card">
            <img src="/choose1.png" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="/fav4.svg" alt="" />
                <h2>CHOOSE</h2>
              </div>
              <p>Select food, which you want now the most and don’t forget about drinks</p>
            </div>
          </div>

          <div className="order__step__card">
            <img src="/choose2.png" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="/fav5.svg" alt="" />
                <h2>MAKE AN ORDER</h2>
              </div>
              <p>Contact us and provide our agent with correct information about your order</p>
            </div>
          </div>
          
          <div className="order__step__card">
            <img src="/choose3.webp" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="/fav6.svg" alt="" />
                <h2>RECEIVE</h2>
              </div>
              <p>Get your order as quickly as possible and enjoy your meal</p>
            </div>
          </div>
          <img src="/choose-vector2.png" alt="" className="curly-line hidden absolute top-18 left-78 w-45 lg:block" />
          <img src="/choose-vector.png" alt="" className="curly-line hidden absolute top-14 right-78 w-38 lg:block" />
        </div>
      </div>

    </section>
  )
}

export default Order