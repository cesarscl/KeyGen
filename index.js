const btnEl = document.querySelector(".btn");

const inputEl = document.getElementById("input");

const copyIconEl = document.getElementById("fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", ()=>{
    createPassword();
});

copyIconEl.addEventListener("click", ()=>{
    copyPassword();
});

function createPassword(){
    const chars ="1234567890abcdefghijklmnopqrstuywxyz!#$%&/()=*:[]{}ABCDEFGHYJKLMNOPQRSTUVWXYZ";
    const passwordLength = 12;
    let password = "";
    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNum, randomNum + 1);
    }

    inputEl.value = password;
}

function copyPassword(){

    inputEl.select();
    navigator.clipboard.writeText(inputEl.value);
    alertContainerEl.innerText = inputEl.value + " Copiado!";
    alertContainerEl.classList.remove("active");

    setTimeout(() => {
        alertContainerEl.classList.add("active");
    }, 2000);
}
