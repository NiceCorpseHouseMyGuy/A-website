document.addEventListener("DOMContentLoaded", async () =>{
    const params = new URLSearchParams(window.location.search);
    const id = 1; //params.get("id");

    const response = await fetch("/furniture" + id);
    const data = await response.json();

    document.getElementById("material").textContent = data.material;
    document.getElementById("itemname").textContent = data.name;
});
