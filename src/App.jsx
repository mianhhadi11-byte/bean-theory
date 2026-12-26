import "./App.css";

function App() {
  const featuredItems = [
    {
      name: "Iced Spanish Latte",
      price: "799 | 949",
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Classic Croissant",
      price: "699",
      image:
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "San Sebastian Cheesecake",
      price: "1099",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const drinks = [
    ["Espresso", "549"],
    ["Doppio", "649"],
    ["Americano", "649"],
    ["Long Black", "699"],
    ["Caffe Latte", "749 | 849"],
    ["Cinnamon Dolce Latte", "749 | 849"],
    ["Spanish Latte", "799 | 899"],
    ["Nutella Latte", "799 | 949"],
    ["Cappuccino", "649 | 749"],
    ["Flat White", "699"],
  ];

  const categories = [
    "Brewing Speciality",
    "Coffee Over Ice",
    "Chillattas & Frappe",
    "Fresh From Oven",
    "Smoothies Bliss",
    "Free Spirits",
    "Matcha Madness",
  ];

  return (
    <div className="app">

      {/* NAVBAR */}

      <header className="navbar">

        <a href="#home" className="brand">
          <div className="brandLogo">BT</div>

          <div className="brandText">
            <h2>BEAN THEORY</h2>
            <p>BEYOND JUST COFFEE</p>
          </div>
        </a>

        <nav className="navLinks">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#menu" className="navButton">
          Order Now
        </a>

      </header>


      {/* HERO */}

      <section className="hero" id="home">

        <div className="heroLeft">

          <p className="heroSmall">
            BEYOND JUST COFFEE
          </p>

          <h1>
            Coffee made
            <br />
            <span>with character.</span>
          </h1>

          <p className="heroDescription">
            From carefully selected beans to handcrafted drinks and
            freshly baked treats, every cup has a story to tell.
          </p>

          <div className="heroButtons">

            <a href="#menu" className="mainButton">
              Explore Menu
            </a>

            <a href="#about" className="outlineButton">
              Our Story
            </a>

          </div>

          <div className="heroBottom">

            <div>
              <strong>100%</strong>
              <span>Fresh Beans</span>
            </div>

            <div>
              <strong>2025</strong>
              <span>Established</span>
            </div>

            <div>
              <strong>7+</strong>
              <span>Menu Categories</span>
            </div>

          </div>

        </div>


        <div className="heroRight">

          <div className="heroCircle"></div>

          <div className="heroImage">

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85"
              alt="Fresh coffee"
            />

          </div>

          <div className="heroBadge">
            <span>BT</span>
            <small>FRESHLY<br />BREWED</small>
          </div>

        </div>

      </section>


      {/* INTRO */}

      <section className="about" id="about">

        <div className="aboutTitle">

          <p>OUR PHILOSOPHY</p>

          <h2>
            Good coffee.
            <br />
            <span>Good moments.</span>
          </h2>

        </div>

        <div className="aboutText">

          <p>
            We believe coffee should be more than just a drink.
            It should be an experience. A place to slow down,
            meet people and enjoy something made with care.
          </p>

          <a href="#menu">
            Discover our menu <span>↗</span>
          </a>

        </div>

      </section>


      {/* FEATURED MENU */}

      <section className="featured" id="menu">

        <div className="sectionHeader">

          <div>
            <p>FROM OUR MENU</p>

            <h2>
              Signature
              <span> favourites.</span>
            </h2>
          </div>

          <div className="sectionNumber">
            01 / 07
          </div>

        </div>


        <div className="featuredGrid">

          {featuredItems.map((item, index) => (

            <div className="featuredCard" key={item.name}>

              <div className="featuredImage">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="imageNumber">
                  0{index + 1}
                </div>

              </div>

              <div className="featuredInfo">

                <div>
                  <h3>{item.name}</h3>
                  <p>Handcrafted signature selection</p>
                </div>

                <strong>{item.price}</strong>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* MENU LIST */}

      <section className="menuArea">

        <div className="menuIntro">

          <p>THE MENU</p>

          <h2>
            Traditional coffee,
            <br />
            <span>our way.</span>
          </h2>

        </div>


        <div className="menuList">

          <div className="menuListHeader">

            <h3>Traditional Italian</h3>

            <span>01</span>

          </div>


          {drinks.map((drink, index) => (

            <div className="menuRow" key={drink[0]}>

              <div className="menuName">

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h4>{drink[0]}</h4>

              </div>

              <strong>{drink[1]}</strong>

            </div>

          ))}

        </div>

      </section>


      {/* CATEGORIES */}

      <section className="categories">

        <div className="categoryHeading">

          <p>EXPLORE</p>

          <h2>
            Something for
            <br />
            <span>everyone.</span>
          </h2>

        </div>


        <div className="categoryList">

          {categories.map((category, index) => (

            <a
              href="#menu"
              className="categoryItem"
              key={category}
            >

              <span>
                0{index + 1}
              </span>

              <h3>{category}</h3>

              <strong>↗</strong>

            </a>

          ))}

        </div>

      </section>


      {/* QUOTE */}

      <section className="quote">

        <div className="quoteMark">“</div>

        <h2>
          Fresh actually
          <br />
          means <span>fresh here.</span>
        </h2>

        <div className="quoteLine"></div>

        <p>
          FROM OUR ROASTERY TO YOUR CUP
        </p>

      </section>


      {/* CTA */}

      <section className="contact" id="contact">

        <div>

          <p>YOUR NEXT COFFEE</p>

          <h2>
            Meet us for
            <br />
            <span>a cup.</span>
          </h2>

        </div>

        <a href="#home" className="mainButton">
          Find Our Cafe ↗
        </a>

      </section>


      {/* FOOTER */}

      <footer>
  <div className="footerBrand">
    <div className="brandLogo">BT</div>
    <div>
      <strong>BEAN THEORY</strong>
      <p>Beyond Just Coffee.</p>
    </div>
  </div>

  <div className="footerLinks">
    <a
      href="https://www.instagram.com/beantheorylhr/"
      target="_blank"
      rel="noreferrer"
    >
      Instagram
    </a>

    <a href="#menu">Menu</a>

    <a href="tel:+923234664878">Contact</a>
  </div>

  <p className="copyright">© 2026 Bean Theory</p>
</footer>

    </div>
  );
}

export default App;