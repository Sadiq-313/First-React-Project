export function Foodlist() {
  const menuItems = [
    {
      title: "Pizza Funghi",
      img: "https://recetinas.com/wp-content/uploads/2023/10/pizza-funghi.jpg",
      paragraph:
        "Fresh mushroom pizza seasoned with herbs and rich mozzarella.",
      Quantity: 9,
    },
    {
      title: "Pizza Salamino",
      img: "https://images.summitmedia-digital.com/spotph/images/2025/02/07/cibo-salamino-piccante-pizza-1738884997.jpg",
      paragraph: "Spicy salami pizza with a flavorful tomato base and cheese.",
      Quantity: 4,
    },
    {
      title: "Pizza Prosciutto",
      img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/48fcca95-c468-4a3d-bd48-d2240ec65a05/Derivates/3871b6f6-b560-40f9-af63-104d91e10db3.jpg",
      paragraph:
        "Traditional pizza topped with prosciutto, mozzarella, and herbs.",
      Quantity: 8,
    },
    {
      title: "Zinger Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      paragraph: "Crispy fried chicken fillet served in a soft sesame bun.",
      Quantity: 11,
    },
    {
      title: "Pasta Alfredo",
      img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a",
      paragraph: "Creamy Alfredo pasta made with cheese and fresh herbs.",
      Quantity: 10,
    },
    {
      title: "BBQ Sandwich",
      img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
      paragraph:
        "Toasted sandwich filled with smoky BBQ chicken and vegetables.",
      Quantity: 6,
    },
  ];

  return (
    <div>
      <ul>
        {menuItems.map((Fooditem) => {
          return (
            <li>
              <div id="imageArea">
                <img src={Fooditem.img} alt="Biryani" />
              </div>

              <div id="paraArea">
                <h3>{Fooditem.title}</h3>
                <p>{Fooditem.paragraph}</p>
                <p>
                  Quantity:{Fooditem.Quantity}{" "}
                  {Fooditem.Quantity >= 10 ? "Buy 1 Get 1 free" : ""}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
