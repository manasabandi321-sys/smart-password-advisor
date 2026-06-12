function checkPassword(){

    let password =
    document.getElementById("password").value;

    let result =
    document.getElementById("result");

    let suggestion =
    document.getElementById("suggestion");

    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[@#$%^&*!]/.test(password);

    if(
        password.length >= 8 &&
        hasUpper &&
        hasLower &&
        hasNumber &&
        hasSpecial
    ){

        result.innerHTML =
        "🟢 Strong Password";

        suggestion.innerHTML = "";
    }
    else{

        result.innerHTML =
        "🔴 Weak Password";

        let first =
        password.charAt(0).toUpperCase() +
        password.slice(1);

        let passwords = [
            first + "@1234",
            first + "@2026",
            first + "#123",
            first + "_1234",
            first + "@5678"
        ];

        let recommend =
        passwords[
        Math.floor(
        Math.random() *
        passwords.length)];

        suggestion.innerHTML =
        "💡 Recommended Password:<br><b>" +
        recommend +
        "</b>";
    }
}
function savePassword() {

    let suggestionText =
    document.getElementById("suggestion").innerText;

    if(suggestionText === ""){
        alert("Generate a password first!");
        return;
    }

    let password =
    suggestionText.replace(
        "💡 Recommended Password:",
        ""
    ).trim();

    let passwords =
    JSON.parse(
        localStorage.getItem("passwordHistory")
    ) || [];

    passwords.unshift(password);

    if(passwords.length > 5){
        passwords.pop();
    }

    localStorage.setItem(
        "passwordHistory",
        JSON.stringify(passwords)
    );

    showSavedPasswords();

    alert("✅ Password Saved!");
}

function showSavedPasswords(){

    let passwords =
    JSON.parse(
        localStorage.getItem("passwordHistory")
    ) || [];

    let html =
    "<h3>🔐 Saved Passwords</h3>";

    passwords.forEach(function(pass){

        html +=
        "<div class='saved-item'>"
        + pass +
        "</div>";

    });

    document.getElementById(
        "savedPasswords"
    ).innerHTML = html;
}

window.onload = function(){

    showSavedPasswords();

};