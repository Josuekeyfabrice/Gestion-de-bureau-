/*==================================================
 AIGLE ROYAL BUREAUX V2.0
 APP.JS
 FONCTIONS COMMUNES
==================================================*/


/*==================================================
 RECUPERER LA SESSION
==================================================*/


function getSession(){


let session =

localStorage.getItem(
CONFIG.storage.session
);



if(!session){

return null;

}



return JSON.parse(session);


}




/*==================================================
 VERIFIER CONNEXION
==================================================*/


function verifierConnexion(){


let session = getSession();



if(!session){


window.location.href="index.html";


return false;


}


return true;


}





/*==================================================
 PROTECTION DES PAGES
==================================================*/


function protegerPage(){


verifierConnexion();


}






/*==================================================
 UTILISATEUR CONNECTE
==================================================*/


function utilisateurActuel(){


return getSession();


}






/*==================================================
 AFFICHAGE PROFIL DANS HEADER
==================================================*/


function afficherUtilisateur(){



let user =
getSession();



if(!user) return;



let nom =
document.getElementById(
"nomUtilisateur"
);



if(nom){

nom.innerHTML =
user.nom;

}




let photo =
document.getElementById(
"photoUtilisateur"
);



if(photo && user.photo){

photo.src =
user.photo;

}



}






/*==================================================
 DECONNEXION
==================================================*/


function logout(){



localStorage.removeItem(

CONFIG.storage.session

);



window.location.href=
"index.html";



}






/*==================================================
 GENERER ID UNIQUE
==================================================*/


function genererID(){


return Date.now().toString()
+
Math.random()
.toString(36)
.substring(2,8);


}






/*==================================================
 NOTIFICATION SIMPLE
==================================================*/


function notification(message){


let box =
document.createElement("div");



box.className="toast";

box.innerHTML=
message;



document.body.appendChild(box);



setTimeout(()=>{


box.remove();



},3000);



}







/*==================================================
 JOURNAL DES ACTIONS
==================================================*/


function enregistrerAction(action){



let journal =

JSON.parse(

localStorage.getItem(
"journalActions"
)

)||[];



let user =
getSession();



journal.unshift({


id:
genererID(),


action:
action,


utilisateur:
user ? user.nom : "Inconnu",


date:
new Date()
.toLocaleString("fr-FR")



});




localStorage.setItem(

"journalActions",

JSON.stringify(journal)

);



}






/*==================================================
 CHARGEMENT GLOBAL
==================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


if(typeof afficherUtilisateur === "function"){


afficherUtilisateur();


}



}

);