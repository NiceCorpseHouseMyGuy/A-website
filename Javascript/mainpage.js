document.addEventListener("DOMContentLoaded", async () =>{
    const response = await fetch("/furniture");
    const data = await response.json();

    let sortedFurniture = [...data];

    let category_select = "Couches"

    const container = document.getElementById("furniture-buttons");

    // console.log(data);

    function setFurnitureLinks(category_select, data) {
        data.filter(data => data.category?.includes(category_select))
        .forEach(furniture => {
            const link = document.createElement("a");

            link.href = "../ItemPage/itempage.html?id=" + furniture.id;
            link.id = "furniture-link"

            container.appendChild(link);

            const img = document.createElement("img");

            img.src = furniture.image;
            img.id = "furniture-link-img"
            link.appendChild(img);

            // console.log(furniture.category);

            const text_name = document.createElement("button-text");

            text_name.id = "furniture-button-text"
            text_name.textContent = furniture.name
            link.appendChild(text_name);

            const text_price = document.createElement("button-text");

            text_price.id = "furniture-button-text-price"
            text_price.textContent = "$" + furniture.price
            link.appendChild(text_price);
        });
    };

    sortedFurniture.sort((a, b) => a.name.localeCompare(b.name));
    
    setFurnitureLinks(category_select, sortedFurniture);

    const category_button = document.querySelectorAll(".category-button");

    category_button.forEach(button => {
        button.addEventListener('click', () => {
            // console.log(button.textContent.trim());

            container.innerHTML = "";

            category_select = button.textContent.trim()

            setFurnitureLinks(category_select, sortedFurniture)  
        });
    });

    const numbers = [];
    
    data.forEach(furniture => {
        numbers.push(furniture.sellinglevel)
    })

    const [highestnumber, secondhighestnumber] = [...numbers].sort((a, b) => b - a);

    // console.log(highestnumber, secondhighestnumber);

    data.filter(data => data.sellinglevel == (highestnumber))
    .forEach(furniture => {
        // console.log(furniture.name);

        sellingname.textContent = furniture.name;
        sellingprice.textContent = "$" + furniture.price + " an ounce";
        sellingimg.src = furniture.image;

        const sellingimglink = document.getElementById("sellingimglink");

        sellingimglink.href = "../ItemPage/itempage.html?id=" + furniture.id;
        
    });

    data.filter(data => data.sellinglevel == (secondhighestnumber))
    .forEach(furniture => {
        // console.log(furniture.name);

        sellingname2.textContent = furniture.name;
        sellingprice2.textContent = "$" + furniture.price + " an ounce";
        sellingimg2.src = furniture.image;

        const sellingimglink = document.getElementById("sellingimglink2");

        sellingimglink.href = "../ItemPage/itempage.html?id=" + furniture.id;
    });

    const sort = document.getElementById("sort");

    sort.addEventListener("change", () => {
        switch (sort.value) {
            case "AZ":
                sortedFurniture.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "ZA":
                sortedFurniture.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "$Low":
                sortedFurniture.sort((a, b) => Number(a.price.replaceAll(",", "")) - Number(b.price.replaceAll(",", "")));
                break;
            case "$High":
                sortedFurniture.sort((a, b) => Number(b.price.replaceAll(",", "")) - Number(a.price.replaceAll(",", "")));
                break;
        };

        container.innerHTML = "";

        setFurnitureLinks(category_select, sortedFurniture);
    });

});