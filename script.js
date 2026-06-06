function displayDateAndDay() {
    let dateObj = new Date();

    let date = dateObj.getDate();
    let month = dateObj.getMonth() + 1; // Months are zero-based
    let year = dateObj.getFullYear();

    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let today = days[dateObj.getDay()];

    let calander = "Date: " + date + "/" + month + "/" + year + " Day: " + today;
    document.getElementById("Mycalander").innerText = calander;
}
function addItem() {
    let itemInput = document.getElementById("itemInput");
    let itemValue = itemInput.value.trim();

    if (itemValue !== "") {
        let li = document.createElement("li");
        li.textContent = itemValue;
        document.getElementById("shoppingList").appendChild(li);
        itemInput.value = "";
    }
}