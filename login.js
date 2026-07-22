/*=========================================
 AIGLE ROYAL BUREAUX V2.0
 LOGIN.JS
=========================================*/



document
.getElementById("loginForm")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let email =
document.getElementById("email")
.value
.trim();



let password =
document.getElementById("password")
.value
.trim();



let message =
document.getElementById("message");





/* ADMIN PRINCIPAL */


if(

email === CONFIG.admin.email

&&

password === CONFIG.admin.password

){



let admin = {


id:
"ADMIN001",


nom:
CONFIG.admin.nom,


email:
CONFIG.admin.email,


role:
CONFIG.admin.role,


photo:
CONFIG.logo


};





localStorage.setItem(

CONFIG.storage.session,

JSON.stringify(admin)

);





window.location.href =
"dashboard.html";



return;


}







/* UTILISATEURS CREES */


let utilisateurs =

JSON.parse(

localStorage.getItem(
CONFIG.storage.utilisateurs

)

)||[];







let utilisateur =

utilisateurs.find(

(user)=>

user.email === email

&&

user.password === password


);






if(utilisateur){



localStorage.setItem(

CONFIG.storage.session,

JSON.stringify(utilisateur)

);



window.location.href =
"dashboard.html";



}

else{


message.innerHTML =

`
<p style="
color:red;
text-align:center;
margin:15px 0;
font-weight:600;
">

Email ou mot de passe incorrect

</p>
`;



}





});