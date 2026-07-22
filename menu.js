/*=========================================================
    AIGLE ROYAL BUREAUX V2.0
    MENU GENERAL
=========================================================*/


document.addEventListener("DOMContentLoaded",()=>{


const session =
utilisateurActuel();



if(session){


let nom =
document.getElementById("userName");


let role =
document.getElementById("userRole");



if(nom){

nom.textContent =
session.nom;

}


if(role){

role.textContent =
session.role;

}



let photo =
document.getElementById("userPhoto");


if(photo){

photo.src =
session.photo || CONFIG.logo;

}


}



});
