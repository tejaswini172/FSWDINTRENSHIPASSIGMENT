function addItem(){

    let input = document.getElementById("itemInput");

    let itemText = input.value;

    if(itemText === ""){
        alert("Please enter an item");
        return;
    }

    let li = document.createElement("li");

    li.innerText = itemText;

    document.getElementById("itemList").appendChild(li);

    input.value = "";

}