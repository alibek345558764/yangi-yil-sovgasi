import './App.css'
import Header from './Components/Header/Header.jsx'
import Footer from "./Components/Footer/Footer.jsx"
import sec_1_img from "./assets/IMAGE (2).svg"
import burchak_left from "./assets/IMAGE (3).svg"
import burchak_right from "./assets/IMAGE (4).svg"
import logos1 from "./assets/IMAGE (5).svg"
import logos2 from "./assets/IMAGE (6).svg"
import logos3 from "./assets/IMAGE (7).svg"
import logos4 from "./assets/IMAGE (8).svg"
import logos5 from "./assets/IMAGE (9).svg"
import home_img from "./assets/Frame (9).svg"
import card_img from "./assets/Frame (10).svg"
import familes from "./assets/Frame (11).svg"
import text_img from "./assets/IMAGE (10).svg"
import pers from "./assets/IMAGE (31).svg"

function App() {
  return (
    <>
      <div className="container">
        <Header />
        <section className='sec-1'>
          <img className='burchak-left' src={burchak_left} alt="" />
          <div className="sec-1-text">

            <h4>Find your dream place</h4>
            <h1>Find house for your <br /> family in minutes</h1>
            <p>Aenean sodales mauris quis tellus facilisis, vel mattis <br /> magna. Interdum curabitur eget aliquam elit in mauris <br /> purus.</p>
            <div className="input-1">
              <input type="search" placeholder='Search' />
              <button className='search-btn'>Find property</button>
            </div>
            <img className='burchak-right' src={burchak_right} alt="" />
          </div>
          <img src={sec_1_img} alt="" />
        </section>
        <section className='sec-2'>
          <div className="logos">
            <p>As seen on the world's best <br /> magazines and media</p>
            <div className="logoss">
              <img src={logos1} alt="" />
              <img src={logos2} alt="" />
              <img src={logos3} alt="" />
              <img src={logos4} alt="" />
              <img src={logos5} alt="" />
            </div>
          </div>
          <div className="sec-2-text">
            <h1>How it works</h1>
            <p>Nunc laoreet consequat nunc at consequat. Praesent aliquam mi id efficitur pellentesque. <br /> Maecenas varius felis felis.</p>
          </div>
          <div className="boxs">
            <div className="box">
              <img src={home_img} alt="" />
              <h2>Find property</h2>
              <p>Odales mauris quis tellus facilisis, vel mattis <br /> magna interdum. Curabitur eget aliquam elit. In <br /> mauris purus, auctor a eleifend non.</p>
            </div>
            <div className="box">
              <img src={home_img} alt="" />
              <h2>Find property</h2>
              <p>Odales mauris quis tellus facilisis, vel mattis <br /> magna interdum. Curabitur eget aliquam elit. In <br /> mauris purus, auctor a eleifend non.</p>
            </div>
            <div className="box">
              <img src={home_img} alt="" />
              <h2>Find property</h2>
              <p>Odales mauris quis tellus facilisis, vel mattis <br /> magna interdum. Curabitur eget aliquam elit. In <br /> mauris purus, auctor a eleifend non.</p>
            </div>
          </div>
          <div className="text-img">
            <div className="text-img-text">
              <h4>Comfort first</h4>
              <h1>The best houses for <br /> family comfort</h1>
              <p>Ectus ipsum faucibus justo, et semper quam nisl in nibh. Proin <br /> sollicitudin, lorem non posuere blandit.</p>
              <div className="buttons">
                <button>Explore properties</button>
                <button>Contact agent </button>
              </div>
            </div>
            <img src={text_img} alt="" />
          </div>
          <div className="text-img">
            <img src={text_img} alt="" />
            <div className="text-img-text">
              <h4>Quick and easy</h4>
              <h1>Fast forward process</h1>
              <p>Ut vitae nisi eu nisi maximus condimentum ac id purus. Duis sit amet mi <br /> arcu praesent nec felis nisl.</p>
              <div className="text-img-text-box">
                <div className="text-box">
                  <img src={home_img} alt="" />
                  <h2>Affordable prices</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.</p>
                </div>
                <div className="text-box">
                  <img src={home_img} alt="" />
                  <h2>Less paper work</h2>
                  <p>Curabitur porta luctus semper donec eget lobortis leo ac finibus nisi.</p>
                </div>
              </div>
              <div className="buttons">
                <button>Explore properties</button>
                <button>Contact agent </button>
              </div>
            </div>
          </div>
        </section>
        <section className='sec-3'>
          <div className="sec-3-text">
            <h4>Properties</h4>
            <h1>Houses in your favorite area</h1>
          </div>
          <div className="cards">
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="buttons">
              <button>Explore properties</button>
              <button>Contact agent </button>
            </div>
          </div>
        </section>
        <section className='sec-4'>
          <div className="sec-4-text">
            <h1>Locations</h1>
            <p>Nunc mi ante, fringilla eget iaculis et, maximus vel purus integer lacus urna, aliquet non <br /> nisl sit amet.</p>
          </div>
          <div className="carts">
            <div className="cart">
              <h2>San Francisco, CA</h2>
              <p>View Properties</p>
            </div>
            <div className="cart">
              <h2>Los Angeles, CA</h2>
              <p>View Properties</p>
            </div>
            <div className="cart">
              <h2>San Diego, CA</h2>
              <p>View Properties</p>
            </div>
            <div className="cart">
              <h2>New York, NY</h2>
              <p>View Properties</p>
            </div>
            <div className="cart">
              <h2>Las Vegas, NV</h2>
              <p>View Properties</p>
            </div>
            <div className="cart">
              <h2>Miami, FL</h2>
              <p>View Properties</p>
            </div>
            <div className="buttons">
              <button>Explore properties</button>
              <button>Contact agent </button>
            </div>
          </div>
          <div className="familes">
            <img src={familes} alt="" />
            <h1>Families are our priority</h1>
            <p>Curabitur eget aliquam elit. In mauris purus, auctor a eleifend non, placerat vel arcu. In non <br /> consectetur lorem. Morbi non varius sapien suscipit mauri.</p>
            <button>Get started</button>
          </div>
        </section>
        <section className='sec-5'>
          <div className="sec-5-text">
            <h1>What customers say</h1>
            <p>Faucibus orci luctus et ultrices posuere cubilia curae.</p>
          </div>
          <div className="boxs-sec-5">
            <div className="box-5">
              <p>⭐⭐⭐⭐⭐</p>
              <p>"Aliquam erat volutpat. Nulla pretium nec <br /> urna et convallis. Ut varius mi lacus, nec <br /> molestie libero ultricies nec. Aenean <br /> lacinia dui elit, ut gravida quam."</p>
              <div className="pers">
                <img src={pers} alt="" />
                <div className="pers-text">
                  <h2>Michael Webb</h2>
                  <p>Customer</p>
                </div>
              </div>
            </div>
            <div className="box-5">
              <p>⭐⭐⭐⭐⭐</p>
              <p>"Aliquam erat volutpat. Nulla pretium nec <br /> urna et convallis. Ut varius mi lacus, nec <br /> molestie libero ultricies nec. Aenean <br /> lacinia dui elit, ut gravida quam."</p>
              <div className="pers">
                <img src={pers} alt="" />
                <div className="pers-text">
                  <h2>Michael Webb</h2>
                  <p>Customer</p>
                </div>
              </div>
            </div>
            <div className="box-5">
              <p>⭐⭐⭐⭐⭐</p>
              <p>"Aliquam erat volutpat. Nulla pretium nec <br /> urna et convallis. Ut varius mi lacus, nec <br /> molestie libero ultricies nec. Aenean <br /> lacinia dui elit, ut gravida quam."</p>
              <div className="pers">
                <img src={pers} alt="" />
                <div className="pers-text">
                  <h2>Michael Webb</h2>
                  <p>Customer</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='sec-6'>
          <div className="sec-6-text">
            <h1>Latest posts</h1>
            <div className="p-btn">
              <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae. <br /> Praesent efficitur nibh massa morbi sagittis ornare dui in ornare.</p>
              <div className="buttons">
                <button>View all</button>
              </div>
            </div>
          </div>
          <div className="cards">
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
            <div className="card">
              <img src={card_img} alt="" />
              <div className="card-text">
                <h2>Cozy studio in Los Angeles</h2>
                <h3>$ 1,200.00 USD</h3>
                <p>2263 Southlea, Los Angeles</p>
                <p>2    2    840sqft</p>
              </div>
            </div>
          </div>
        </section>
        <Footer/>
      </div>
    </>
  )
}

export default App
