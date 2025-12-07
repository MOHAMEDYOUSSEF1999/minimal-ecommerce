let emailInput = document.getElementById("emailInput");
let string = "string";
let isEmailValid = false;
let isPasswordValid = false;
emailInput.oninput = function () {
  let emailInputValue = emailInput.value;
  let regForStartOfEmailWithLetter = /^[^\d]/;
  let regForNonWhiteSpaceInEmail = /^\S+$/;
  let m1 = document.getElementById("m1");
  let m2 = document.getElementById("m2");
  if (!regForStartOfEmailWithLetter.test(emailInputValue)) {
    m1.innerHTML = "Email must not start with a number";
    m1.style.color = "red";
  } else {
    m1.innerHTML =
      '<img src="assets/images/green-check-mark-verified-circle-16223.svg" alt="" width="16px">&nbsp;&nbsp;email valid does not start with a number';
    m1.style.color = "green";
  }
  if (!regForNonWhiteSpaceInEmail.test(emailInputValue)) {
    m2.innerHTML = "Email must not contain spaces";
    m2.style.color = "red";
  } else {
    m2.innerHTML =
      '<img src="assets/images/green-check-mark-verified-circle-16223.svg" alt="" width="16px">&nbsp;&nbsp;Email does not contain spaces';
    m2.style.color = "green";
  }
  isEmailValid =
    regForStartOfEmailWithLetter.test(emailInputValue) &&
    regForNonWhiteSpaceInEmail.test(emailInputValue);
};

let passwordInput = document.getElementById("Password");
passwordInput.oninput = function () {
  let passwordInputValue = passwordInput.value;

  let s1 = document.getElementById("s1");
  let s2 = document.getElementById("s2");
  let s3 = document.getElementById("s3");

  let rgExForNonWhiteSpace = /^\S+$/;
  let rgExForSpecialCharacter = /^(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
  if (passwordInputValue.length < 9) {
    s1.innerHTML = "Password must be at least 8 Characters long";
    s1.style.color = "red";
  } else {
    s1.innerHTML =
      '<img src="assets/images/green-check-mark-verified-circle-16223.svg" alt="" width="16px">&nbsp;&nbsp;password length is valid you entered: ' +
      passwordInputValue.length +
      " character";
    s1.style.color = "green";
  }
  if (!rgExForNonWhiteSpace.test(passwordInputValue)) {
    s2.innerHTML = "Password must not contain spaces";
    s2.style.color = "red";
  } else {
    s2.innerHTML =
      '<img src="assets/images/green-check-mark-verified-circle-16223.svg" alt="" width="16px">&nbsp;&nbsp;"Password does not contain spaces"';
    s2.style.color = "green";
  }
  if (!rgExForSpecialCharacter.test(passwordInputValue)) {
    s3.innerHTML = "Password must contain at least one special Character ";
    s3.style.color = "red";
  } else {
    s3.innerHTML =
      '<img src="assets/images/green-check-mark-verified-circle-16223.svg" alt="" width="16px">&nbsp;&nbsp;password contains a special character';
    s3.style.color = "green";
  }
  isPasswordValid =
    !(passwordInputValue.length < 9) &&
    rgExForNonWhiteSpace.test(passwordInputValue) &&
    rgExForSpecialCharacter.test(passwordInputValue);
};
document.getElementById("form1").onsubmit = function (event) {
  if (isEmailValid && isPasswordValid) {
    event.submit();
  } else {
    event.preventDefault();
    window.alert("please fill the form with correct inputs");
  }
};
