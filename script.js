// Product list
const products = [
  { name: "Dressing Table", price: "₹7,000", image: "https://ik.imagekit.io/durian1985/Durian/durian/product/800x800/product_2022100610131665051198_53756.jpg" },
  { name: "Dining Table", price: "₹30,000", image: "https://m.media-amazon.com/images/I/711DxvZTb7L._SL1500_.jpg" },
  { name: "Sofa", price: "₹29,500", image: "https://i.pinimg.com/originals/6e/be/3b/6ebe3b679bb0ea7630a2db1f924da32b.jpg" },
  { name: "King Bed", price: "₹45,000", image: "https://www.nilkamalfurniture.com/cdn/shop/products/RELAXOKINGBEDHONEYWALNUT_LRELAXOKINGBEDHYW_01.jpg?v=1668160995&width=720" },
  { name: "Chair", price: "₹21,999", image: "https://www.contemporist.com/wp-content/uploads/2016/12/modern-wooden-chair-301116-347-04.jpg" },
  { name: "Table", price: "₹4,000", image: "https://ronixtools.com/en/blog/wp-content/uploads/2021/03/Learn-how-to-make-a-simple-wooden-table-at-home1.jpg" }
];

// Render products
const container = document.getElementById("product-list");
if (container) {
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <div class="info">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
      </div>
    </div>
  `).join("");
}
