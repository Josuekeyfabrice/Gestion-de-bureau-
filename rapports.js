/*====================================================
 AIGLE ROYAL BUREAUX MANAGEMENT
 RAPPORTS JS FINAL
====================================================*/


let rapports=[];



document.addEventListener(
"DOMContentLoaded",
()=>{


chargerRapports();


document
.getElementById("formRapport")
.addEventListener(
"submit",
creerRapport
);



});







function creerRapport(e){


e.preventDefault();




let session =

JSON.parse(

localStorage.getItem(
"aigleRoyalSession"
)

);





let rapport={


id:
Date.now(),




titre:

document
.getElementById(
"titreRapport"
)
.value,




categorie:

document
.getElementById(
"categorieRapport"
)
.value,




contenu:

document
.getElementById(
"contenuRapport"
)
.value,





auteur:

session ?

session.nom :

"Administration",




date:

new Date()
.toLocaleString("fr-FR"),




statut:

"Publié"



};







rapports.unshift(
rapport
);






/*
 IMPORTANT :
 C'EST CETTE LIGNE QUI
 CORRIGE LE DASHBOARD
*/


localStorage.setItem(

"rapportsAigle",

JSON.stringify(
rapports
)

);







alert(
"Rapport publié avec succès"
);





document
.getElementById(
"formRapport"
)
.reset();





chargerRapports();



}





function chargerRapports(){



rapports=

JSON.parse(

localStorage.getItem(
"rapportsAigle"
)

)||[];





afficherRapports();



}








function afficherRapports(){



let zone =

document.getElementById(
"listeRapports"
);



if(!zone)
return;




zone.innerHTML="";





if(rapports.length===0){


zone.innerHTML=

`

<p>

Aucun rapport disponible

</p>

`;


return;

}





rapports.forEach(

(rapport,index)=>{


zone.innerHTML +=


`

<div class="info-card">


<h3>

<i class="fa fa-file"></i>

${rapport.titre}

</h3>



<p>

Catégorie :
${rapport.categorie}

</p>



<p>

Auteur :
${rapport.auteur}

</p>



<p>

Date :
${rapport.date}

</p>




<button onclick="ouvrirRapport(${index})">

<i class="fa fa-eye"></i>

Lire


</button>




<button onclick="supprimerRapport(${index})">


<i class="fa fa-trash"></i>

Supprimer


</button>



</div>



`;



}


);



}









function ouvrirRapport(index){



let rapport=

rapports[index];





let fenetre=

window.open();




fenetre.document.write(

`

<h1>

${rapport.titre}

</h1>


<h3>

${rapport.categorie}

</h3>


<p>

${rapport.contenu}

</p>


<hr>


Auteur :
${rapport.auteur}

<br>


Date :
${rapport.date}


`

);



}








function supprimerRapport(index){



if(confirm(
"Supprimer ce rapport ?"
)){



rapports.splice(
index,
1
);




localStorage.setItem(

"rapportsAigle",

JSON.stringify(
rapports
)

);




chargerRapports();



}



}