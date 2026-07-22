/*=========================================================
 AIGLE ROYAL BUREAUX V2.0
 PROFIL.JS
 Gestion du profil utilisateur
 DEVELOPPEUR : IGUNDA SADOKI BENEDICTION
=========================================================*/


/*=========================================================
 VARIABLES
=========================================================*/


let utilisateurConnecte = null;

let photoBase64 = "";



/*=========================================================
 CHARGER UTILISATEUR CONNECTE
=========================================================*/


function chargerProfil(){


    const session = JSON.parse(

        localStorage.getItem("aigleRoyalSession")

    );



    if(!session){


        window.location.href="index.html";

        return;


    }



    let utilisateurs = JSON.parse(

        localStorage.getItem("utilisateursAigle")

    ) || [];



    utilisateurConnecte = utilisateurs.find(


        user => user.id === session.id


    );



    if(!utilisateurConnecte){


        alert("Utilisateur introuvable");

        return;


    }



    afficherProfil();


}






/*=========================================================
 AFFICHAGE DU PROFIL
=========================================================*/


function afficherProfil(){



    document.getElementById("profilePhoto").src =


    utilisateurConnecte.photo || 
    "image/default-user.png";




    document.getElementById("profileName").textContent =


    utilisateurConnecte.nom;



    document.getElementById("profileRole").textContent =


    utilisateurConnecte.role || "Membre";





    document.getElementById("nom").value =


    utilisateurConnecte.nom || "";



    document.getElementById("email").value =


    utilisateurConnecte.email || "";



    document.getElementById("telephone").value =


    utilisateurConnecte.telephone || "";



    document.getElementById("adresse").value =


    utilisateurConnecte.adresse || "";



    document.getElementById("fonction").value =


    utilisateurConnecte.fonction || "";



    document.getElementById("departement").value =


    utilisateurConnecte.departement || "";



}






/*=========================================================
 CHARGER PHOTO
=========================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


chargerProfil();



const photoInput = document.getElementById(

"photoInput"

);



if(photoInput){



photoInput.addEventListener(

"change",

function(){


const fichier=this.files[0];



if(!fichier)

return;




const lecteur = new FileReader();



lecteur.onload=function(e){


photoBase64=e.target.result;



document.getElementById(

"profilePhoto"

).src = photoBase64;



};



lecteur.readAsDataURL(fichier);



});



}



}

);






/*=========================================================
 ENREGISTRER PHOTO
=========================================================*/


function sauvegarderPhoto(){



if(!photoBase64){



alert(

"Veuillez choisir une photo"

);



return;


}



utilisateurConnecte.photo = photoBase64;



sauvegarderUtilisateur();



alert(

"Photo mise à jour avec succès"

);



}







/*=========================================================
 MODIFIER INFORMATIONS
=========================================================*/


function modifierProfil(){



utilisateurConnecte.nom =

document.getElementById("nom").value;



utilisateurConnecte.email =

document.getElementById("email").value;



utilisateurConnecte.telephone =

document.getElementById("telephone").value;



utilisateurConnecte.adresse =

document.getElementById("adresse").value;



sauvegarderUtilisateur();



mettreAJourSession();



alert(

"Profil mis à jour avec succès"

);



}





/*=========================================================
 SAUVEGARDE UTILISATEUR
=========================================================*/


function sauvegarderUtilisateur(){



let utilisateurs = JSON.parse(

localStorage.getItem("utilisateursAigle")

) || [];




utilisateurs = utilisateurs.map(user=>{


if(user.id === utilisateurConnecte.id){


return utilisateurConnecte;


}



return user;



});




localStorage.setItem(

"utilisateursAigle",

JSON.stringify(utilisateurs)

);



}





/*=========================================================
 ACTUALISER SESSION
=========================================================*/


function mettreAJourSession(){



let session = JSON.parse(

localStorage.getItem("aigleRoyalSession")

);



if(!session)

return;




session.nom = utilisateurConnecte.nom;

session.photo = utilisateurConnecte.photo;



localStorage.setItem(

"aigleRoyalSession",

JSON.stringify(session)

);



}







/*=========================================================
 CHANGER MOT DE PASSE
=========================================================*/


function changerMotDePasse(){



let ancien = 

document.getElementById(

"ancienPassword"

).value;




let nouveau =

document.getElementById(

"nouveauPassword"

).value;





if(!ancien || !nouveau){



alert(

"Veuillez remplir tous les champs"

);



return;


}






if(

ancien !== utilisateurConnecte.password

){



alert(

"Ancien mot de passe incorrect"

);



return;


}





utilisateurConnecte.password = nouveau;



sauvegarderUtilisateur();



document.getElementById(

"ancienPassword"

).value="";



document.getElementById(

"nouveauPassword"

).value="";




alert(

"Mot de passe modifié avec succès"

);



}






/*=========================================================
 EXPORT POUR AUTRES MODULES
=========================================================*/


function getProfilActuel(){


return utilisateurConnecte;


}