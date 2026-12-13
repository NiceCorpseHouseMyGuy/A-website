document.addEventListener("DOMContentLoaded", async () =>{
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const response = await fetch("/furniture/" + id);
    const furniture = await response.json();

    console.log(furniture)

    document.getElementById("itemname").textContent = furniture.name;
    document.getElementById("price").textContent = "$" + furniture.price;
    document.getElementById("material").textContent = "Material: " + furniture.material;
    document.getElementById("category").textContent = "Category: " + furniture.category;
    document.getElementById("itemimage").src = furniture.image;
});