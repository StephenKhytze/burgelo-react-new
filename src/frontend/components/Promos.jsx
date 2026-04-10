import React from 'react'

const Promos = () => {
  return (
    <section className="promos">
      <div className="container">
        <div className="promos__wrapper relative flex flex-col gap-2 max-w-[95%] mx-auto
                    lg:flex-row lg:max-w-full">

          <div className="offer bg-[url(/offers1.png)] bg-cover flex items-center justify-center h-150
                      lg:absolute lg:top-[50%] lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[-50%] lg:w-[48.5%] lg:h-145" id="offer-1">
            <div className="text">
              <h2 className="text-[2rem] md:text-[2.5rem]">SPECIAL OFFER</h2>
              <h1>BUY 2 GET 3</h1>
              <p>Use Our Special Offer Quicker!</p>
            </div>
          </div>

          <div className="offer__wrapper grid grid-cols-1 gap-2
                      md:grid-cols-2 lg:flex lg:justify-between lg:w-full">
            <div className="offer bg-[url(/offers2.png)] relative bg-cover flex flex-col items-center h-screen
                        md:h-165 lg:w-[23.5%] lg:h-145" id="offer-2">
              <div className="text absolute bottom-45
                          md:bottom-25
                          lg:bottom-15">
                <img className="w-44" src="/happy.png" alt="" />
                <div className="inner__text flex flex-col gap-2 -translate-y-5">
                  <h2 className="text-[2.5rem]">HOURS</h2>
                  <h3>Mon - Fri 1 P.M. - 3 P.M.</h3>
                </div>
              </div>
            </div>
            <div className="offer bg-[url(/offers3.png)] relative bg-cover bg-center flex flex-col items-center h-screen
                        md:h-165 lg:w-[23.5%] lg:h-145" id="offer-3">
              <div className="text relative top-44.5
                          md:top-25
                          lg:top-10">
                <img className="w-60" src="/15-off.png" alt="" />
                <h2 className="text-[1.75rem] translate-x-4 -translate-y-4">FIRST ORDER</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Promos