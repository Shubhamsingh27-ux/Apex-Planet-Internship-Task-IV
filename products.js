document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('year').textContent = new Date().getFullYear();

    const productsGrid = document.getElementById("productsGrid");
    const products = [
        { name: "Wireless Mouse", price: 799, category: "Electronics" },
        { name: "Notebook", price: 199, category: "Stationery" },
        { name: "Headphones", price: 1299, category: "Electronics" },
        { name: "coffee Mug", price: 349, category: "kitchen" },
        { name: "Backpack", price: 999, category: "Accessories" },
        { name: "Pen Set", price: 149, category: "Stationery" },
    ];

    const renderProducts = (items) => {
        productsGrid.innerHTML = "";
        if (items.length === 0) {
            productsGrid.innerHTML = "<p>No products found.</p>";
            return;
        }
        items.forEach(p => {
            const card = document.createElement("div");
            card.className = "card product-card";
            card.innerHTML = `<h3>${p.name}</h3><p>₹${p.price}</p><small>${p.category}</small>`;
            productsGrid.appendChild(card);
        });
    };

    renderProducts(products);
});