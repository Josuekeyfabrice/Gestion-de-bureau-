/*====================================================
 AIGLE ROYAL BUREAUX MANAGEMENT
 DASHBOARD JS FINAL
====================================================*/


document.addEventListener(
"DOMContentLoaded",
()=>{


chargerUtilisateur();

chargerStatistiques();

chargerGraphique();

chargerActivites();

chargerRapports();

chargerDocuments();

chargerMessages();

chargerReunions();



});






/*=========================================
 UTILISATEUR CONNECTE
=========================================*/


function chargerUtilisateur(){


let utilisateur =

JSON.parse(

localStorage.getItem(
"aigleRoyalSession"
)

);



if(!utilisateur)
return;



let nom =
document.getElementById(
"nomUtilisateur"
);


let role =
document.getElementById(
"roleUtilisateur"
);


let photo =
document.getElementById(
"photoUtilisateur"
);




if(nom)

nom.textContent =
utilisateur.nom;



if(role)

role.textContent =
utilisateur.role;



if(photo && utilisateur.photo)

photo.src =
utilisateur.photo;



}









/*=========================================
 STATISTIQUES
=========================================*/


function chargerStatistiques(){



let modules={


Membres:
"membresAigle",


Utilisateurs:
"utilisateursAigle",


Presences:
"presenceAigle",


Rapports:
"rapportsAigle",


Emails:
"emailsAigle",


Reunions:
"reunionsAigle",


Documents:
"documentsAigle",


Messages:
"messagesAigle",


Salaires:
"salairesAigle"



};





Object.keys(modules)
.forEach(


nom=>{


let donnees =

JSON.parse(

localStorage.getItem(
modules[nom]
)

)||[];




let element =

document.getElementById(
"total"+nom
);




if(element)

element.textContent =
donnees.length;



}



);



}









/*=========================================
 GRAPHIQUE CERCLE
=========================================*/


function chargerGraphique(){



let canvas =

document.getElementById(
"statistiqueCercle"
);



if(!canvas)
return;




let donnees=[


compter("membresAigle"),


compter("utilisateursAigle"),


compter("presenceAigle"),


compter("rapportsAigle"),


compter("documentsAigle"),


compter("messagesAigle")


];






new Chart(

canvas,

{


type:"doughnut",


data:{


labels:[

"Membres",

"Utilisateurs",

"Présences",

"Rapports",

"Documents",

"Messages"

],


datasets:[{


data:donnees



}]


},



options:{


responsive:true,


plugins:{


legend:{


position:"bottom"


}


}



}


}


);



}








function compter(nom){



return (

JSON.parse(

localStorage.getItem(nom)

)||[]

).length;


}









/*=========================================
 ACTIVITES
=========================================*/


function chargerActivites(){



let zone =

document.getElementById(
"activites"
);



if(!zone)
return;



let activites=[];




let rapports=
compter("rapportsAigle");

let documents=
compter("documentsAigle");

let messages=
compter("messagesAigle");

let membres=
compter("membresAigle");




activites.push(
"👥 "+membres+
" membre(s)"
);



activites.push(
"📄 "+rapports+
" rapport(s)"
);



activites.push(
"📁 "+documents+
" document(s)"
);



activites.push(
"💬 "+messages+
" message(s)"
);





zone.innerHTML="";



activites.forEach(

act=>{


zone.innerHTML +=

`

<li>

${act}

</li>

`;


}


);



}









/*=========================================
 RAPPORTS RECENTS
=========================================*/


function chargerRapports(){


afficherListe(

"rapportsRecents",

"rapportsAigle"

);


}








/*=========================================
 DOCUMENTS
=========================================*/


function chargerDocuments(){


afficherListe(

"documentsRecents",

"documentsAigle"

);


}







/*=========================================
 MESSAGES
=========================================*/


function chargerMessages(){


afficherListe(

"messagesRecents",

"messagesAigle"

);


}







/*=========================================
 REUNIONS
=========================================*/


function chargerReunions(){


afficherListe(

"reunionsRecentes",

"reunionsAigle"

);


}








function afficherListe(zoneId,storage){



let zone=

document.getElementById(
zoneId
);



if(!zone)
return;




let liste =

JSON.parse(

localStorage.getItem(storage)

)||[];




zone.innerHTML="";




if(liste.length===0){


zone.innerHTML=

`

<p>
Aucune donnée disponible
</p>

`;

return;

}





liste
.slice(0,5)
.forEach(

element=>{


zone.innerHTML +=

`

<div class="info-card">

<h3>

${

element.titre ||

element.nom ||

element.message ||

"Information"

}

</h3>


<small>

${

element.date ||

""

}

</small>


</div>

`;


}


);



}