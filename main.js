let form = document.getElementById("for");
let un = document.getElementById("username");
let emlid = document.getElementById("Email");
let paswrd = document.getElementById("Password");
let cpaswrd = document.getElementById("Confrim-password");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (inputValidate()) {
        let obj = {
            usern: un.value,
            pass: paswrd.value
        };
        let setdata = JSON.parse(localStorage.getItem("register items")) || [];
        setdata.push(obj);
        localStorage.setItem("register items", JSON.stringify(setdata));
        location.href = "index.html";
    } else {
        console.log("false");
    }
});

function inputValidate() {
    let username = un.value.trim();
    let email = emlid.value.trim();
    let password = paswrd.value.trim();
    let conpas = cpaswrd.value.trim();
    let success = true;

    if (username === "") {
        setError(un, "Enter your username");
        success = false;
    } else {
        setSuccess(un);
    }

    if (email === "") {
        setError(emlid, "Enter your email ID");
        success = false;
    } else if (validateEmail(email) === null) {
        setError(emlid, "Enter a valid email ID");
        success = false;
    } else {
        setSuccess(emlid);
    }

    if (password === "") {
        setError(paswrd, "Enter your password");
        success = false;
    } else if (password.length < 8) {
        setError(paswrd, "Password should be at least 8 characters long");
        success = false;
    } else {
        setSuccess(paswrd);
    }

    if (conpas === "") {
        setError(cpaswrd, "Confirm your password");
        success = false;
    } else if (conpas !== password) {
        setError(cpaswrd, "Passwords do not match");
        success = false;
    } else {
        setSuccess(cpaswrd);
    }

    return success;
}

function setError(element, msg) {
    const parent = element.parentElement;
    const errorDisplay = parent.querySelector(".errormsg");
    if (errorDisplay) errorDisplay.innerText = msg;

    element.classList.add("error");
    element.classList.remove("success");
}

function setSuccess(element) {
    const parent = element.parentElement;
    const errorDisplay = parent.querySelector(".errormsg");
    if (errorDisplay) errorDisplay.innerText = "";

    element.classList.remove("error");
    element.classList.add("success");
}

function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
}
