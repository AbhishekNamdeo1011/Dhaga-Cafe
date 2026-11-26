import React, {useState} from 'react'

const menu = [
  {label:'Pizza & sandwiches', page:'food-2', groups:[
    ['Pizza', [['Margherita Di Casa',310],['Verdure Di Casa',310],['Corny Affair',310],['Pepper Popper',310],['Pomodoro Bliss',310],['Funghi Di Casa',390],['Paneer Di Casa',390],['Forest Feast',390],['Cheese Pizza',400]]],
    ['Sandwiches',[['Grilled Cheese Sandwich',250],['Corn Cheese Sandwich',250],['Veg Club Sandwich',250],['Paneer Tangle Sandwich',270],['House Special Loaf Sandwich',300]]]
  ]},
  {label:'Small plates', page:'food-3', groups:[
    ['Snacks',[['Simply Salt Fries',150],['Peri Pepper Fries',170],['Cheese Lava Fries',240],['Classic Salsa Nachos',240],['Classic Creamy Hummus with Warm Pita',250],['Cheese-on-Fire Toast',260],['Tomato Burst Bruschetta',270],['Falafel and Hummus Duo',280],['Cheese Blast Nachos',300]]],
    ['Sweet corn',[['Classic Butter Sweet Corn',120],['Peri Peri Sweet Corn',140],['Chilli Lemon Sweet Corn',140],['Veg Cheese Sweet Corn',180]]]
  ]},
  {label:'Burgers & wraps', page:'food-4', groups:[
    ['Burgers',[['Crispy Aloo Tikki Burger',230],['Veg Chipotle Burger',250],['Tandoori / Makhni Paneer Burger',270],['Korean Hot Garlic Burger',270],['Falafel Burger',270],['American Veggie Burger',270]]],
    ['Wraps',[['Classic Veggie Wrap',200],['Kathi Wrap',200],['Veg Cheese Corn Wrap',250],['Tandoori / Makhni Paneer Wrap',280],['Falafel Wrap',280]]]
  ]},
  {label:'Soups & sides', page:'food-5', groups:[
    ['Soups',[['Crystal Vegetable Soup',100],['Red Velvet Soup',120],['Herbal Mushroom Broth',120],['Fiery Citrus Soup',120],['Crispy Crunch Manchow Soup',120]]],
    ['Salads',[['Sprout Crunch Stitch',200],['Woven Fruit Medley',200],['Spice-Kissed Caesar Salad',250],['Greek Stitch Salad',250]]],
    ['Sides',[['Potato Wedges',150],['Onion Rings',150],['Veg Nuggets',150],['Pizza Pockets',170],['Hara Bhara Kebab',180],['Cheese Corn Nuggets',180]]]
  ]},
  {label:'Wok & momos', page:'food-6', groups:[
    ['From the wok',[['Classic Hakka Noodles',200],['Red Dragon Noodles',200],['Burnt Garlic Noodles',250],['Wok Tossed Garden Rice',200],['Red Heat Rice',200],['Burnt Garlic Fried Rice',250],['Sizzling Manchurian',250],['Honey Chilli Potato',250],['Tangy Lotus Bites',250],['Kung Fu Paneer',300],['Fiery Paneer 65',300],['Japanese Tempura Veggies',250],['Thai Yellow Curry Bowl',300],['Thai Green Curry Bowl',300]]],
    ['Momos · steamed / fried',[['Classic Veg Momos','200 / ₹230'],['Signature Paneer Momos','250 / ₹280'],['Cheesy Corn Momos','250 / ₹280']]]
  ]},
  {label:'Pasta & waffles', page:'food-7', groups:[
    ['Pasta · penne / spaghetti',[['Pomodoro Bliss','250 / ₹300'],['Alfredo Velvet','260 / ₹310'],['Spicy Arrabiata','260 / ₹310'],['Rosatella Delight','260 / ₹310']]],
    ['More pasta',[['Alfredo Mac n’ Cheese',260],['Aglio e Olio Spaghetti',300]]],
    ['Waffles',[['Milk Chocolate Waffle',200],['White Chocolate Waffle',200],['Double Chocolate Waffle',200],['Mad About Nutella',250],['KitKat Waffle',250],['Oreo Waffle',250],['Triple Chocolate Waffle',250],['Nutella Brownie Waffle',300],['Lotus Biscoff Waffle',300]]]
  ]},
  {label:'Dessert & chocolate', page:'dessert-1', groups:[
    ['Dessert',[['Classic Chocolate Brownie',200],['Nutella Brownie',250],['Brownie Sizzler',350],['Classic Sundae',350]]],
    ['Hot chocolate',[['Nutella Hot Chocolate',320],['Classic Hot Chocolate',300]]]
  ]}
]

function Heading({label,children}) {
  return <div className="reveal"><p className="eyebrow"><i/>{label}</p><h2 className="display-title">{children}</h2></div>
}

export function About() {
  return <section id="about" className="editorial"><div><Heading label="THE CAFÉ">Upstairs in <em>Vidya Nagar.</em></Heading><p className="body-copy">Above Narmadapuram Road, Dhaaga opens onto a terrace lined with plants and tables. Settle indoors by the mural or take your pizza outside as the lights come on.</p></div><img className="venue-shot" loading="lazy" src="/assets/venue-5.jpg" alt="Tables beneath the painted wall mural inside Dhaaga Café"/></section>
}

export function Featured() {
  return <section id="featured" className="menu-section featured"><Heading label="FROM THE KITCHEN">Three to <em>try.</em></Heading><div className="picks">
    {[['Verdure Di Casa','Garden vegetables on a baked pizza base.',310],['Kung Fu Paneer','Paneer and peppers in a tangy chilli glaze.',300],['Lotus Biscoff Waffle','A warm waffle with caramelised biscuit spread and cookie crunch.',300]].map(([name,desc,price])=><article key={name}><h3>{name}</h3><p>{desc}</p><strong>₹{price}</strong></article>)}
  </div></section>
}

export function Menu() {
  const [selected,select]=useState(menu[0])
  return <section id="menu" className="menu-section"><Heading label="DINE-IN MENU">At the <em>table.</em></Heading><div className="filters flex flex-wrap gap-2" role="group" aria-label="Menu categories">{menu.map(category=><button key={category.page} aria-pressed={selected===category} onClick={()=>select(category)}>{category.label}</button>)}</div>
    <div key={selected.page} className="menu-spread"><div className="dish-groups">{selected.groups.map(([group,items])=><div key={group}><h3>{group}</h3><dl>{items.map(([dish,price])=><div key={dish}><dt>{dish}</dt><dd>₹{price}</dd></div>)}</dl></div>)}</div><details className="print-menu"><summary>See original printed menu page</summary><img loading="lazy" src={'/assets/menu-'+selected.page+'.jpg'} alt={'Printed '+selected.label+' menu with descriptions and prices'}/></details></div>
  </section>
}

export function Services() {
  return <section id="services" className="editorial services"><Heading label="AT DHAAGA">Dinner, drinks &amp; <em>open mics.</em></Heading><div className="service-list">{[
    ['Vegetarian kitchen','Share pizza and pasta, or order wok-tossed noodles, paneer and steamed momos.'],
    ['Indoor & rooftop dining','Pick a table in the lounge or dine outside on the terrace. Coffee, chai and hot chocolate go with an evening catch-up.'],
    ['Community events','Dhaaga has hosted open mics with local poets, musicians and storytellers. Call the café to ask about the next gathering.']
  ].map(([name,copy])=><div key={name}><h3>{name}</h3><p>{copy}</p></div>)}</div></section>
}

export function Gallery() {
  const views=[[1,'On the rooftop'],[4,'In the lounge'],[3,'A table for two'],[6,'By the window']]
  return <section id="gallery" className="menu-section"><Heading label="PHOTO GALLERY">Inside <em>Dhaaga.</em></Heading><div className="venue-grid">{views.map(([id,title])=><figure key={id}><img src={'/assets/venue-'+id+'.jpg'} alt={title+' at Dhaaga Café'} loading="lazy"/><figcaption>{title}</figcaption></figure>)}</div></section>
}

export function Guests() {
  return <section id="testimonials" className="editorial guest"><Heading label="GUEST RATINGS">From our <em>guests.</em></Heading><div className="rating"><strong>4.8<span> / 5</span></strong><p>57 Google ratings</p><small>As listed on Swiggy Dineout · November 2026</small></div></section>
}

export function Reservations() {
  return <section id="reservation" className="editorial"><Heading label="TABLE ENQUIRIES">Plan your <em>table.</em></Heading><div><p className="body-copy">Coming with friends or planning a family dinner? Call with your date, time and group size. The café team can confirm seating and availability.</p><a className="btn reserve-call" href="tel:+918839172225">Call for a table</a></div></section>
}
