import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Clock3,
  Instagram,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  Phone,
  X,
} from 'lucide-react';
import logo from './assets/logo-transparent.png';
import './styles.css';

const menuGroups = {
  food: {
    label: 'Food',
    sections: [
      {
        title: 'Sushi',
        items: [
          ['Veg Tempura Roll', 'Sweet and sour rice filled with tempura fried veggies and spicy sauce.', '425'],
          ['Cucumber Cream Cheese', 'Sweet and sour rice filled with cucumber, tempura flakes & cream cheese.', '425'],
          ['Avocado Crunchy', 'Sweet and sweet rice filled with tempura flakes, avocado, spicy Japanese mayo.', '525'],
          ['Avocado Cream Cheese', 'Sweet and sour rice filled with avocado, cream cheese, tempura flakes.', '599'],
          ['Tempura Prawn Sushi', 'Sweet and sticky rice filled with spicy sauce and crispy tempura prawn.', '499'],
          ['Dynamite Prawn Sushi', 'Sweet and sour rice filled with Sichuan, spicy sauce and crispy prawn.', '529'],
          ['California Roll', 'Sweet and sour rice filled with crab stick, avocado, cucumber, Japanese mayo.', '599'],
          ['Spicy Crab Stick Maki Roll', 'Sweet and sour rice filled with spicy sauce, crab stick & tanoki.', '625'],
        ],
      },
      {
        title: 'Nigiri Sushi',
        items: [
          ['Poached Prawn (Ebi)', 'Tender poached prawn served over seasoned sushi rice for a delicate, sweet taste.', '225 per pc'],
          ['Salmon (Sake)', 'Fresh, buttery salmon paired with seasoned sushi rice for a rich and delicate bite.', '250 per pc'],
          ['Squid (Ika)', 'Tender squid over seasoned sushi rice for a light, delicate bite.', '275 per pc'],
          ['Salmon & Cheese', 'Fresh salmon & creamy cheese over seasoned sushi rice for a rich, indulgent bite.', '275 per pc'],
        ],
      },
      {
        title: 'Ramen',
        items: [
          ['Spicy Shoyu Ramen', 'Slow-simmered chicken broth infused with tare and chilli oil, folded with fresh noodles and finished with chicken roulade, sesame, spring onion and seaweed.', '525'],
          ['Shoyu Ramen', 'Slow-simmered chicken broth enriched with soy tare, cradling fresh noodles, soy-cured eggs and chicken roulade, finished with sesame, spring onion and seaweed.', '525'],
          ['Veg Ramen', 'A delicate vegetable stock gently simmered with soy and aromatics, layered with fresh noodles, earthy mushrooms, sesame, spring onion, chuma and purple cabbage.', '425'],
        ],
      },
      {
        title: 'Pasta',
        items: [
          ['Cacio e Pepe', 'Spaghetti pasta tossed with crushed black pepper, bechamel and Parmesan.', '425'],
          ['Rigatoni Ala Vodka', 'Rigatoni pasta tossed in vodka sauce and cheese.', '425'],
          ['Spaghetti Alfredo', 'Spaghetti pasta tossed in bechamel and cheese.', '425'],
          ['Pesto Ala Rigatoni', 'Rigatoni pasta tossed in pesto bechamel, cheese and topped with Parmesan.', '449'],
          ['Spaghetti Aglio e Olio', 'Spaghetti pasta tossed in olive oil, chilli flakes, parsley and topped with Parmesan.', '389'],
        ],
      },
      {
        title: 'Pizza',
        items: [
          ['Classic Margherita', 'Thin crust base topped with Pomodoro sauce and mozzarella.', '525'],
          ['Mushroom and Cheese', 'Thin crust base topped with pomodoro sauce, mushrooms and mozzarella.', '545'],
          ['Spicy Sausage', 'Thin crust base topped with Pomodoro sauce, mozzarella and spicy sausage.', '625'],
          ['Pesto Olive Pizza', 'Thin crust base topped with Pomodoro sauce, mushrooms and mozzarella.', '625'],
          ['Farmhouse Pizza', 'Thin crust base topped with pomodoro sauce, veggies and mozzarella cheese.', '625'],
        ],
      },
      {
        title: 'Sides',
        items: [
          ['Salted fries', 'Crispy golden fries lightly seasoned with salt, offering a simple, classic and satisfying bite.', '225'],
          ['Peri peri fries', 'Crispy golden fries tossed in a bold, spicy Peri-Peri seasoning for a fiery and flavourful bite.', '250'],
          ['The Big Load Fries', 'Crispy fried fries topped with cheddar sauce, jalapeño, olives and capers.', '375'],
          ['The Big Load Nachos', 'Nachos topped with cheddar sauce, jalapeño, olives and lettuce.', '375'],
          ['Truffle Fries', 'Sweet and sweet rice filled with tempura flakes, avocado, spicy Japanese mayo.', '375'],
          ['The Gourmet Fries', 'Crispy fries topped with cheddar foam, olives, Parmesan, jalapeño.', '425'],
          ['Tempura Prawns', 'Crispy fried tempura prawns dusted with togarashi powder, served with wasabi mayo and soy sauce.', '620'],
        ],
      },
      {
        title: 'Wings',
        items: [
          ['Ghost Pepper Chicken Wings', 'Fried wings tossed with a blend of peri peri and ghost pepper.', '375'],
          ['Buffalo Chicken Wings', 'Fried wings tossed with buffalo sauce.', '375'],
          ['Peri Peri Chicken Wings', 'Crispy fried chicken patty, lemon garlic mayo, lettuce with Hokkaido buns.', '325'],
          ['Barbaque Chicken Wings', 'Crispy chicken wings tossed in house-made barbecue sauce.', '375'],
        ],
      },
      {
        title: 'Burger',
        items: [
          ['The Veggie Vault', 'Veggie patty, spicy mayo, cheese slice, lettuce with Hokkaido bun.', '275'],
          ['The Chicken Smash', 'Chicken smash patty, lemon garlic mayo, lettuce, cheese slice with Hokkaido bun.', '375'],
          ['The Big Daddy', 'Crispy fried chicken patty, lemon garlic mayo, lettuce with Hokkaido buns.', '375'],
          ['Bang Bang Chicken Burger', 'Crispy fried chicken patty with bang bang sauce, lettuce with Hokkaido buns.', '425'],
        ],
      },
      {
        title: 'Desserts',
        items: [
          ['Tiramisu', 'Ladyfinger biscuit soaked in espresso and topped with mascarpone cream.', '380'],
          ['Chocolate Tiramisu', 'Ladyfinger biscuit soaked in espresso and layered with chocolate ganache and mascarpone.', '420'],
          ['Tiramisu French Toast', 'Hokkaido bread dipped with silky egg and milk batter, fried to perfection, topped with smooth pastry cream and cocoa powder.', '420'],
          ['Honey Banana French Toast', 'Hokkaido bread dipped with silky egg and milk batter, fried to perfection, topped with smooth pastry cream, banana, honey and cinnamon sugar.', '420'],
        ],
      },
    ],
  },
  beverages: {
    label: 'Beverages',
    sections: [
      {
        title: 'Coffee',
        items: [
          ['The OG', 'Nescafé blended with a dash of chocolate syrup, vanilla, milk and ice.', '199'],
          ['Jaggery Cold Coffee', 'Espresso shot blended with vanilla, milk, jaggery and ice.', '240'],
          ['Hazelnut Cold Coffee', 'Espresso shot blended with vanilla, milk, jaggery and ice.', '240'],
        ],
      },
      {
        title: 'Matcha drinks',
        items: [
          ['Honey Iced Matcha', 'Ice, honey, milk, premium grade matcha.', '280'],
          ['Mango Matcha Latte', 'Ice, mango crush, milk, premium grade matcha.', '325'],
          ['Strawberry Iced Matcha', 'Ice, strawberry crush, milk, premium grade matcha.', '325'],
        ],
      },
      {
        title: 'Iced drinks',
        items: [
          ['Tiramisu Iced Latte', 'Espresso shot blended with ice, milk, tiramisu syrup, vanilla cream, topped with ladyfinger. Contains egg.', '280'],
          ['Popcorn Latte', 'Espresso shot blended with housemade caramel, ice, vanilla cream and topped with caramel popcorn.', '280'],
        ],
      },
    ],
  },
};

const locations = [
  {
    id: 'kalyan',
    number: '01',
    name: 'Meats & Plants Café – Kalyan',
    reviewsName: 'Meats & Plants Café – Kalyan',
    area: 'KALYAN',
    shortArea: 'Chikan Ghar, Kalyan',
    address: 'Shop No. 6, Chikan Ghar Road, Opposite Sandeep Hotel, Chikan Ghar, Kalyan, Maharashtra 421301, India.',
    phone: '+91 98334 12539',
    phoneLink: '+919833412539',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Meats+%26+Plants+Shop+No+6+Chikan+Ghar+Road+Kalyan+Maharashtra+421301',
    embedUrl: 'https://www.google.com/maps?q=Meats+%26+Plants+Shop+No+6+Chikan+Ghar+Road+Kalyan+Maharashtra+421301&output=embed',
    hoursSummary: 'Tue/Wed/Fri–Sun · 1–11 PM · Thu · 1–10:30 PM',
    hours: [
      ['Monday', 'Closed'],
      ['Tuesday', '1:00 PM – 11:00 PM'],
      ['Wednesday', '1:00 PM – 11:00 PM'],
      ['Thursday', '1:00 PM – 10:30 PM'],
      ['Friday', '1:00 PM – 11:00 PM'],
      ['Saturday', '1:00 PM – 11:00 PM'],
      ['Sunday', '1:00 PM – 11:00 PM'],
    ],
  },
  {
    id: 'thane',
    number: '02',
    name: 'Meats & Plants Café – Thane',
    reviewsName: 'Meats & Plants Café – Hiranandani Estate, Thane',
    area: 'HIRANANDANI ESTATE · THANE',
    shortArea: 'Hiranandani Estate, Thane West',
    address: 'Shop No. 21, Rosa Manhattan, Hiranandani Estate, Thane West, Thane, Maharashtra 400607, India.',
    phone: '+91 98674 32539',
    phoneLink: '+919867432539',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Meats+%26+Plants+Shop+21+Rosa+Manhattan+Hiranandani+Estate+Thane+West+400607',
    embedUrl: 'https://www.google.com/maps?q=Meats+%26+Plants+Shop+21+Rosa+Manhattan+Hiranandani+Estate+Thane+West+400607&output=embed',
    hoursSummary: 'Daily · 12:30 PM – 12:00 AM',
    hours: [
      ['Monday', '12:30 PM – 12:00 AM'],
      ['Tuesday', '12:30 PM – 12:00 AM'],
      ['Wednesday', '12:30 PM – 12:00 AM'],
      ['Thursday', '12:30 PM – 12:00 AM'],
      ['Friday', '12:30 PM – 12:00 AM'],
      ['Saturday', '12:30 PM – 12:00 AM'],
      ['Sunday', '12:30 PM – 12:00 AM'],
    ],
  },
];

const petals = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 41 + 5) % 100}%`,
  delay: `${-((index * 3.17) % 22)}s`,
  duration: `${13 + (index % 7) * 2}s`,
  size: `${8 + (index % 5) * 2.5}px`,
  drift: `${(index % 2 ? 1 : -1) * (24 + (index % 5) * 10)}px`,
  sway: `${(index % 2 ? -1 : 1) * (12 + (index % 4) * 5)}px`,
  shade: index % 3,
}));

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function App() {
  const [activeBranch, setActiveBranch] = useState(
    () => window.location.hash.toLowerCase().includes('thane') ? 'thane' : 'kalyan',
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisitPage, setIsVisitPage] = useState(
    () => window.location.pathname.replace(/\/+$/, '') === '/visit',
  );
  const [isMenuPage, setIsMenuPage] = useState(
    () => window.location.pathname.replace(/\/+$/, '') === '/menu',
  );
  const [activeMenu, setActiveMenu] = useState(
    () => window.location.hash === '#beverages' ? 'beverages' : 'food',
  );
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const closeMenu = () => setMenuOpen(false);
  const selectBranch = (branchId) => setActiveBranch(branchId);
  const homeUrl = isVisitPage || isMenuPage ? '/' : '#home';
  const storyUrl = isVisitPage || isMenuPage ? '/#story' : '#story';
  const menuUrl = '/menu';
  useEffect(() => {
    document.title = isVisitPage
      ? 'Visit Us | Meats & Plants Café'
      : isMenuPage
        ? 'Menu | Meats & Plants Café'
        : 'Meats & Plants — A little taste of Japan';
  }, [isVisitPage, isMenuPage]);

  useEffect(() => {
    const updateRoute = () => {
      const path = window.location.pathname.replace(/\/+$/, '');
      setIsVisitPage(path === '/visit');
      setIsMenuPage(path === '/menu');
      setActiveMenu(window.location.hash === '#beverages' ? 'beverages' : 'food');
      setMenuOpen(false);
    };
    window.addEventListener('popstate', updateRoute);
    return () => window.removeEventListener('popstate', updateRoute);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
  }, [isVisitPage]);

  useEffect(() => {
    const updateHashTarget = () => {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      if (targetId.includes('thane')) setActiveBranch('thane');
      if (targetId.includes('kalyan')) setActiveBranch('kalyan');
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
    };
    window.addEventListener('hashchange', updateHashTarget);
    return () => window.removeEventListener('hashchange', updateHashTarget);
  }, []);

  return (
    <>
      <div className="petal-layer" aria-hidden="true">
        {petals.map((petal) => (
          <span
            className="petal"
            key={petal.id}
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              width: petal.size,
              height: `calc(${petal.size} * 1.35)`,
              '--drift': petal.drift,
              '--sway': petal.sway,
              '--petal-opacity': petal.shade === 0 ? 0.62 : petal.shade === 1 ? 0.45 : 0.52,
              '--petal-hue': petal.shade === 1 ? '#f5d9dd' : petal.shade === 2 ? '#e9b8c4' : '#efc8d0',
            }}
          />
        ))}
      </div>
      <motion.div className="scroll-progress" style={{ width: progress }} />

      <header className="site-header">
        <a className="brand" href={homeUrl} aria-label="Meats & Plants Café home" onClick={closeMenu}>
          <img src={logo} alt="" />
          <span>MEATS <i>&</i> PLANTS</span>
        </a>
        <button
          className="mobile-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <MenuIcon size={21} />}
        </button>
        <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href={homeUrl} onClick={closeMenu}>Home</a>
          <a href={storyUrl} onClick={closeMenu}>Our Story</a>
          <a href={menuUrl} onClick={closeMenu}>Menu</a>
          <a className="nav-visit" href="/visit" onClick={closeMenu}>Visit Us <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        {isVisitPage ? (
          <VisitPage locations={locations} activeBranch={activeBranch} selectBranch={selectBranch} />
        ) : isMenuPage ? (
          <MenuPage
            activeMenu={activeMenu}
            selectMenu={(category) => {
              setActiveMenu(category);
              window.history.replaceState(null, '', `/menu#${category}`);
            }}
          />
        ) : (
          <>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
              TWO LOCATIONS · KALYAN &amp; THANE
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              A little taste<br />of <em>Japan.</em>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              Good food, lovely company and a cosy corner to call yours.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
              <a className="button button-dark" href={menuUrl}>Explore the menu <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#story">Our story <ArrowDown size={14} /></a>
            </motion.div>
            <span className="hero-index">A GOOD PLACE TO LAND <i>—</i> 01</span>
          </div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            aria-label="The original Meats & Plants café emblem, framed by floral shapes"
          >
            <div className="art-sun" />
            <div className="art-orbit orbit-a" />
            <div className="art-orbit orbit-b" />
            <span className="hero-flower-mark" aria-hidden="true">✿</span>
            <motion.span className="floating-blossom blossom-one" animate={{ y: [0, -9, 0], rotate: [0, 14, 0] }} transition={{ duration: 5, repeat: Infinity }}>✿</motion.span>
            <motion.span className="floating-blossom blossom-two" animate={{ y: [0, 8, 0], rotate: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity }}>✳</motion.span>
            <span className="art-caption">A little pause in your day</span>
            <span className="art-side-note">GOOD THINGS GROW HERE</span>
          </motion.div>
          <a className="scroll-cue" href="#story"><span>SCROLL TO WANDER</span><ArrowDown size={14} /></a>
        </section>

        <div className="ticker" aria-label="Good food, good mood, good company, little joys">
          <div className="ticker-track">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index}>GOOD FOOD <b>·</b> GOOD MOOD <b>·</b> GOOD COMPANY <b>·</b> LITTLE JOYS <b>·</b></span>
            ))}
          </div>
        </div>

        <section className="story section-shell" id="story">
          <motion.div className="section-kicker" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span>01 — OUR STORY</span><span>A PLACE TO PAUSE</span>
          </motion.div>
          <div className="story-grid">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="eyebrow">MORE THAN A CAFÉ</p>
              <h2>More than a café.<br /><em>A little escape.</em></h2>
            </motion.div>
            <motion.div className="story-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p>Meats &amp; Plants is a place where good food meets good company. Inspired by a relaxed café culture, we bring together delicious food, refreshing drinks and a welcoming atmosphere.</p>
              <p>Whether you’re catching up with friends, enjoying a meal or simply taking a break, there’s always a place for you here.</p>
              <a href="#our-story" className="underlined-link">Get to know us <ArrowUpRight size={15} /></a>
            </motion.div>
          </div>
          <div className="about-details" id="our-story">
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="about-number">01</span><h3>Our Story</h3>
              <p>A welcoming café for everyday moments, shared meals and conversations that deserve a little more time.</p>
            </motion.article>
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="about-number">02</span><h3>Our Food</h3>
              <p>Good food and refreshing drinks are at the heart of the café experience. Visit us to explore the menu.</p>
            </motion.article>
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="about-number">03</span><h3>Our Atmosphere</h3>
              <p>Relaxed, warm and made for good company — whether you’re meeting friends or taking a moment for yourself.</p>
            </motion.article>
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="about-number">04</span><h3>Our Philosophy</h3>
              <p>Make everyone feel welcome, make time for the little things and leave room for one more at the table.</p>
            </motion.article>
          </div>
          <motion.div className="values-row" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div><span className="value-icon">✿</span><b>Thoughtful details</b><small>A little care in the everyday.</small></div>
            <div><span className="value-icon">☼</span><b>Time together</b><small>Good company, always welcome.</small></div>
            <div><span className="value-icon"><Leaf size={20} /></span><b>A moment to unwind</b><small>A cosy pause in your day.</small></div>
          </motion.div>
        </section>

        <HomeMenuCards />

        <section className="home-locations section-shell" id="locations">
          <div className="section-kicker"><span>04 — FIND US AROUND</span><span>TWO LOCATIONS · ONE WELCOME</span></div>
          <div className="home-location-heading">
            <div><p className="eyebrow">A TABLE NEAR YOU</p><h2>Find Us<br /><em>Around.</em></h2></div>
            <p>Two little corners in Kalyan and Hiranandani Estate, Thane. We’d love to welcome you.</p>
          </div>
          <div className="home-location-grid">
            {locations.map((location) => (
              <article className={`home-location-card location-${location.id}`} key={location.id}>
                <span className="location-area">LOCATION {location.number} — {location.area}</span>
                <h3>{location.id === 'thane' ? 'Hiranandani Estate, Thane' : 'Kalyan'}</h3>
                <p className="location-short-address">{location.shortArea}</p>
                <p className="location-address">{location.id === 'kalyan'
                  ? 'Shop No. 6, Chikan Ghar Road, Opposite Sandeep Hotel, Kalyan.'
                  : 'Shop No. 21, Rosa Manhattan, Hiranandani Estate, Thane West.'}</p>
                <div className="location-card-actions">
                  <a className="underlined-link" href={`/visit#location-${location.id}`}>Explore Location <ArrowUpRight size={14} /></a>
                  <a className="review-link" href={`/visit#reviews-${location.id}`}>Read Our Reviews <ArrowUpRight size={13} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-about">
            <a className="brand footer-brand" href={homeUrl}>
              <img src={logo} alt="" /><span>MEATS <i>&</i> PLANTS</span>
            </a>
            <p>Good food, lovely company<br />and a cosy corner to call yours.</p>
          </div>
          <div className="footer-links">
            <span className="footer-label">WANDER A LITTLE</span>
            <a href={homeUrl}>Home</a><a href={storyUrl}>Our Story</a><a href={menuUrl}>Menu</a><a href="/visit">Visit Us</a>
          </div>
          <div className="footer-address">
            <span className="footer-label">OUR LOCATIONS</span>
            {locations.map((location) => (
              <div className="footer-branch" key={location.id}>
                <a href={`/visit#location-${location.id}`}>{location.id === 'kalyan' ? 'Kalyan' : 'Hiranandani Estate, Thane'} <ArrowUpRight size={13} /></a>
              </div>
            ))}
          </div>
          <div className="footer-social">
            <span className="footer-label">STAY IN TOUCH</span>
            <p>Instagram details to be added.</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram (café account to be added)">Instagram <Instagram size={15} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MEATS &amp; PLANTS CAFÉ</span>
          <span>MADE FOR LITTLE JOYS</span>
          <a href={homeUrl}>BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}

function HomeMenuCards() {
  const cards = [
    { id: 'food', number: '01', title: 'Food Menu', description: 'Sushi, ramen, pasta, pizza, sides and more.', action: 'Explore Food' },
    { id: 'beverages', number: '02', title: 'Drinks Menu', description: 'Coffee, matcha, iced drinks, frappes and refreshing favourites.', action: 'Explore Drinks' },
  ];

  return (
    <section className="menu-section" id="menu">
      <div className="section-shell menu-inner">
        <div className="section-kicker"><span>03 — THE MENU</span><span>GOOD THINGS, TO BE DISCOVERED</span></div>
        <div className="menu-heading">
          <div><p className="eyebrow">A PLACE AT THE TABLE</p><h2>Something good<br /><em>is waiting.</em></h2></div>
        </div>
        <div className="home-menu-grid">
          {cards.map((card) => (
            <article className={`home-menu-card home-menu-${card.id}`} key={card.id}>
              <div className="home-menu-art" aria-hidden="true">
                <span className="home-menu-art-number">{card.number}</span>
                <span className="home-menu-art-orbit home-menu-orbit-one" />
                <span className="home-menu-art-orbit home-menu-orbit-two" />
                <span className="home-menu-art-flower">✿</span>
                <span className="home-menu-art-caption">{card.id === 'food' ? 'MADE TO BE SHARED' : 'A LITTLE MOMENT TO SIP'}</span>
              </div>
              <div className="home-menu-card-copy">
                <span className="menu-label">{card.id === 'food' ? 'FOOD MENU' : 'BEVERAGES'}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a className="button button-dark" href={`/menu#${card.id}`}>
                  {card.action}<ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuPage({ activeMenu, selectMenu }) {
  const currentMenu = menuGroups[activeMenu] || menuGroups.food;
  return (
    <section className="menu-page section-shell">
      <header className="menu-page-heading">
        <p className="eyebrow">A PLACE AT THE TABLE</p>
        <h1>Something for<br /><em>Every Craving.</em></h1>
        <p>Explore our little collection of comforting plates, Japanese favourites and refreshing drinks.</p>
      </header>

      <div className="menu-tabs" role="tablist" aria-label="Menu categories">
        {Object.entries(menuGroups).map(([key, menu]) => (
          <button
            type="button"
            role="tab"
            id={`menu-tab-${key}`}
            aria-selected={activeMenu === key}
            aria-controls={key}
            className={activeMenu === key ? 'active' : ''}
            key={key}
            onClick={() => selectMenu(key)}
          >
            {menu.label}
          </button>
        ))}
      </div>

      <div
        className="menu-content"
        id={activeMenu}
        role="tabpanel"
        aria-labelledby={`menu-tab-${activeMenu}`}
      >
        {currentMenu.sections.map((section, index) => (
          <section className="menu-category-section" key={section.title}>
            <div className="menu-category-heading">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
            </div>
            <div className="menu-item-grid">
              {section.items.map(([name, description, price]) => (
                <article className="menu-item" key={name}>
                  <div className="menu-item-heading">
                    <h3>{name}</h3>
                    <span className="menu-item-price">{price}</span>
                  </div>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function VisitPage({ locations, activeBranch, selectBranch }) {
  return (
    <>
      <section className="visit-page-hero section-shell">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          TWO CAFÉS · ONE WARM WELCOME
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          Find Your Little<br /><em>Escape.</em>
        </motion.h1>
        <motion.p className="visit-page-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          Two locations, one place for good food, lovely company and little moments.
        </motion.p>
      </section>

      <section className="visit-section visit-page-section" id="locations">
        <div className="section-shell visit-inner">
          <div className="section-kicker"><span>01 — OUR LOCATIONS</span><span>KALYAN &amp; HIRANANDANI ESTATE</span></div>
          <div className="branch-selector" aria-label="Select a café branch">
            {locations.map((location) => (
              <button
                type="button"
                key={location.id}
                className={activeBranch === location.id ? 'active' : ''}
                aria-pressed={activeBranch === location.id}
                onClick={() => {
                  selectBranch(location.id);
                  document.getElementById(`location-${location.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                {location.id === 'kalyan' ? 'Kalyan' : 'Hiranandani Estate, Thane'}
                <ArrowDown size={14} />
              </button>
            ))}
          </div>
          <div className="branch-list">
            {locations.map((location) => (
              <article
                className={`branch-card${activeBranch === location.id ? ' is-selected' : ''}`}
                id={`location-${location.id}`}
                key={location.id}
                aria-current={activeBranch === location.id ? 'location' : undefined}
              >
                <div className="branch-card-heading">
                  <div>
                    <p className="eyebrow">LOCATION {location.number} — {location.area}</p>
                    <h2>{location.id === 'thane' ? 'Meats & Plants Café – Hiranandani Estate' : location.name}</h2>
                  </div>
                  <button
                    type="button"
                    className="branch-select"
                    aria-pressed={activeBranch === location.id}
                    onClick={() => selectBranch(location.id)}
                  >
                    {activeBranch === location.id ? 'Selected location' : 'Select location'}
                  </button>
                </div>
                <div className="branch-content">
                  <div className="branch-details">
                    <div className="branch-detail">
                      <span className="visit-icon"><MapPin size={19} /></span>
                      <div><span className="branch-detail-label">ADDRESS</span><p>{location.address}</p></div>
                    </div>
                    <div className="branch-detail">
                      <span className="visit-icon"><Phone size={18} /></span>
                      <div><span className="branch-detail-label">CALL THE CAFÉ</span><a href={`tel:${location.phoneLink}`}>{location.phone}</a></div>
                    </div>
                    <div className="branch-map">
                      <iframe
                        src={location.embedUrl}
                        title={`Google Maps - ${location.name}`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                    <a className="button button-dark directions-button" href={location.mapUrl} target="_blank" rel="noreferrer">
                      Get Directions <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="branch-hours">
                    <div className="hours-heading"><Clock3 size={18} /><div><span className="branch-detail-label">OPENING HOURS</span><h3>Come by when it suits you.</h3></div></div>
                    <table>
                      <tbody>
                        {location.hours.map(([day, time]) => (
                          <tr key={day} className={time === 'Closed' ? 'closed-day' : undefined}>
                            <th scope="row">{day}</th><td>{time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="hours-note">Hours shown are local time.</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section section-shell" id="reviews">
        <div className="section-kicker"><span>02 — KIND WORDS</span><span>SHARED BY OUR GUESTS</span></div>
        <div className="reviews-heading">
          <div><p className="eyebrow">A LITTLE LOVE FROM OUR GUESTS</p><h2>A Little Love<br /><em>From Our Guests.</em></h2></div>
          <p>Good food is even better when shared. Here's what our guests have to say.</p>
        </div>
        <div className="reviews-grid">
          {locations.map((location) => (
            <article className={`review-branch-card review-${location.id}`} id={`reviews-${location.id}`} key={location.id}>
              <span className="location-area">LOCATION {location.number} — GOOGLE REVIEWS</span>
              <h3>{location.reviewsName}</h3>
              <p className="review-invite">See what our guests are saying.</p>
              <a className="button button-dark" href={location.mapUrl} target="_blank" rel="noreferrer">Read More Google Reviews <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
