function Menu() {
  const dishes = [
    {
      name: "Margherita Pizza",
      description: "Fresh mozzarella, basil, and tomato sauce",
      price: "$12",
    },
    {
      name: "BBQ Chicken Bowl",
      description: "Grilled chicken, rice, corn, and house sauce",
      price: "$14",
    },
    {
      name: "Veggie Burger",
      description: "Plant-based patty with avocado and crispy onions",
      price: "$11",
    },
    {
      name: "Classic Cheeseburger",
      description: "Juicy beef patty, cheddar, lettuce, tomato, and pickles",
      price: "$13",
    },
  ];

  return (
    <section id="menu">
      <h2>Featured Menu</h2>
      <p>Discover our most popular dishes, made fresh daily for easy online ordering.</p>
      <div className="menu-grid">
        {dishes.map((dish) => (
          <article key={dish.name} className="menu-card">
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
            <span>{dish.price}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;
