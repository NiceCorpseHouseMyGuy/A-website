document.addEventListener("DOMContentLoaded", async () =>{
    const params = new URLSearchParams(window.location.search);
    const id = 1; //params.get("id");

    const response = await fetch("/furniture");
    const data = await response.json();

    const container = document.getElementById("furniture-buttons");

    data.forEach(furniture => {
        const button = document.createElement("button");

        button.textContent = furniture.name;

        container.appendChild(button);
    });

    button.addEventListener("click", () => {
        window.location.href = "../ItemPage/itempage.html?id=" + furniture.id;

    console.log(data)

    document.getElementById("material").textContent = data.material;
    document.getElementById("itemname").textContent = data.name;
    
    });
});

