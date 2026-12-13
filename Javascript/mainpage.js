document.addEventListener("DOMContentLoaded", async () =>{
    const response = await fetch("/furniture");
    const data = await response.json();

    const category_select = "Couches"

    const container = document.getElementById("furniture-buttons");

    console.log(data);

    function setFurnitureLinks(category_select) {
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

            const text = document.createElement("button-text");

            text.id = "furniture-button-text"
            text.textContent = furniture.name
            link.appendChild(text);
        });
    };

    setFurnitureLinks(category_select);

    const category_button = document.querySelectorAll(".category-button");

    category_button.forEach(button => {
        button.addEventListener('click', () => {
            console.log(button.textContent.trim());

            container.innerHTML = "";

            let category_select = button.textContent.trim()

            setFurnitureLinks(category_select)  
        });
    });

    const numbers = [];
    
    data.forEach(furniture => {
        numbers.push(furniture.sellinglevel)
    })

    const [highestnumber, secondhighestnumber] = [...numbers].sort((a, b) => b - a);

    console.log(highestnumber, secondhighestnumber);

    data.filter(data => data.sellinglevel == (highestnumber))
    .forEach(furniture => {
        console.log(furniture.name);

        sellingname.textContent = furniture.name;
        sellingprice.textContent = "$" + furniture.price + " an ounce";
        sellingimg.src = furniture.image;
        
    });

    data.filter(data => data.sellinglevel == (secondhighestnumber))
    .forEach(furniture => {
        console.log(furniture.name);

        sellingname2.textContent = furniture.name;
        sellingprice2.textContent = "$" + furniture.price + " an ounce";
        sellingimg2.src = furniture.image;
    });

});