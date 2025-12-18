const input = document.getElementById("myInput");
const button = document.getElementById("myButton");
const list = document.getElementById("list");

// функція додавання країни
function addCountry() {
    const country = input.value.trim();

    if (country !== "") {
        const li = document.createElement("li");
        li.textContent = country;
        list.appendChild(li);
        input.value = "";
    }
}

// натискання кнопки
button.addEventListener("click", addCountry);

// натискання Enter з клавіатури
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addCountry();
    }
});

