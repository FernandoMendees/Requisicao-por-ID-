import {searchForUser} from "./api.js";

const idInput = document.getElementById("user-id-input");
const userDataContent = document.getElementById("user-data-container");

document.getElementById("search-button").addEventListener("click", async() => {
    userDataContent.textContent = '';

    const valueID = idInput.value;

    if(!valueID.trim()) 
        return;

    const numberID = Number(valueID);

    if(Number.isNaN(numberID)) 
        return;

    const user = await searchForUser(numberID);

    try {const p = document.createElement("p")
    p.classList.add("empty-message")

    p.innerHTML = `
                DADOS:
                ID: ${user.id} <br>
                NOME: ${user.name} <br>
                USERNAME: ${user.username} <br>
                EMAIL: ${user.email} <br>
                `;

    userDataContent.appendChild(p);

    } catch(error) {
        console.log(error);
    }
})