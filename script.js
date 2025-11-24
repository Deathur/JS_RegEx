let password = document.querySelector(".password");
const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)  (?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,}$/;
let information = document.querySelector(".verification");

password.addEventListener('input', ()=>{
    let passwordText = password.value;
    console.log(passwordText);
    if (regex.test(passwordText)){
        information.innerHTML = "Mot de passe fort";
        console.log("Mot de passe fort");
    }
    else {
        information.innerHTML = "Mot de passe faible";
    }
    
})