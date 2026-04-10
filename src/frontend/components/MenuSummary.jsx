import React from 'react'

const MenuSummary = () => {
  return (
    <section className="menu__summary md:-mt-14 lg:mt-0">
      <div className="container">
        <div className="menu__summary__wrapper md:grid md:grid-cols-3 max-w-[95%] mx-auto
                    lg:max-w-full lg:gap-8">
          
          <div className="menu__summary__card">
            <img src="/burger.png" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>17</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name flex-col md:max-w-50 lg:max-w-full">
                <h2>BEEF CLASSIC</h2>
                <h1>BURGERS</h1>
              </div>
              <p>Try this delicious burger containing of two fried parts of a whole-grain bun, a juicy piece of beef, cheese and lettuce.</p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>

          <div className="menu__summary__card">
            <img src="/pasta.png" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>12.00</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name">
                <h2>THE BEST </h2>
                <h2>PASTA</h2>
              </div>
              <p>Our pasta with seafood is mixed perfectly with a glass of white wine.</p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>

          <div className="menu__summary__card">
            <img src="/soup1_01-300x300.webp" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>13.50</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name">
                <h2>SEASON SOUP</h2>
              </div>
              <p>We offer you a special dish – our season soup containing season vegetables.</p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default MenuSummary