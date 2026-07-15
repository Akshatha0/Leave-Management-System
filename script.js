let form = document.getElementById("leaveForm");

let table = document.getElementById("leaveTable");


form.addEventListener("submit", function(event){

    event.preventDefault();


    let name = document.getElementById("name").value;

    let id = document.getElementById("id").value;

    let type = document.getElementById("leaveType").value;

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;



    let row = table.insertRow();


    row.innerHTML = `

    <td>${name}</td>

    <td>${id}</td>

    <td>${type}</td>

    <td>${from} to ${to}</td>

    <td>
        <button onclick="approve(this)">
        Pending
        </button>
    </td>

    `;


    form.reset();


});


function approve(button){

    if(button.innerHTML=="Pending"){

        button.innerHTML="Approved";

        button.style.background="green";

    }

    else{

        button.innerHTML="Pending";

        button.style.background="orange";

    }

}
