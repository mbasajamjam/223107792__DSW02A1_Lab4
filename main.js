let expected = document.getElementById("expected").value;
let actual = document.getElementById("actual").value;
let compareBtn = document.getElementById("compare-btn");

let list = document.createElement("ol");
document.body.appendChild(list)

let noChange = "No differences found"

compareBtn.addEventListener("click",function(){
    if (expected.length != actual.length && expected != actual){
        list.className = "change"
        let lineLength = console.log("Length differs:"+"<"+expected.length+","+ "<"+actual.length)
        let listItem1 = document.createElement("li");
        listItem1.textContent = expected;
        list.appendChild(listItem1);

        let listItem2 = document.createElement("li");
        listItem2.textContent = actual;
        list.appendChild(listItem2);
    }
    else{
        list.className ="nochange"
        let listItem = document.createElement("li");
        listItem.textContent=noChange;
        document.getElementsByClassName("nochange").appendChild(listItem)
    }
})



