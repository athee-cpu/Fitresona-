const accountBtn = document.getElementById("accountBtn");
const dropdown = document.getElementById("accountDropdown");

accountBtn.addEventListener("click", function (e) {
    e.preventDefault();
    dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
});

document.addEventListener("click", function (e) {
    if (!e.target.closest(".account-menu")) {
        dropdown.style.display = "none";
    }
});
