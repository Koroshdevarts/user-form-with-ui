let userDataForm = document.getElementById("userDataForm")
let userName = document.getElementById("userName")
let userAge = document.getElementById("userAge")
let userNumber = document.getElementById("userNumber")
let userCertificate = document.getElementById("userCertificate")
let userBirthday = document.getElementById("userBirthday")
let submitForm = document.getElementById("submitForm")

userDataForm.addEventListener("submit", (e) => {

    console.log(e.target.value);

    let userDataResult = {
        name: userName.value,
        age: userAge.value,
        number: userNumber.value,
        certificate: userCertificate.value,
        birthday: userBirthday.value

    };
    console.log(userDataResult);


    e.preventDefault();
})