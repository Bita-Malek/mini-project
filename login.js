const modeBtn = document.getElementById("mode");
modeBtn.addEventListener("click", () => {
    alert("click shodam");
    if (document.body.classList.contains("dark-mode")) {
        document.body.classList.remove("dark-mode");
    } else {
        document.body.classList.add("dark-mode");
    }
});

document.querySelector(".Google").addEventListener( "click", () => {
    alert("ba google login shodam");
});

document.querySelector(".apple").addEventListener( "click", () => {
    alert("ba apple login shodam");
});

document.querySelector(".signIn").addEventListener("click" , ()=>  {
 if(document.getElementById("error").innerHTML == ""){
    let p = document .createElement("p");
    p.innerHTML = "ramz eshtebahe! try again";
    document.getElementById("error").appendChild(p);
}
});

document.getElementById("language").addEventListener("click", () => {
    if (document.getElementById("languages").style.display == "block"){
         document.getElementById("languages").style.display = "none";
}
    else {
     document.getElementById("languages").style.display = "block";
}
});
const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form submitted");
});