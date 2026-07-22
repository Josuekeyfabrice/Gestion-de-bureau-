/*=========================================
 AIGLE ROYAL BUREAUX V2.0
 PRESENCE.JS FINAL
=========================================*/


let presences=[];



document.addEventListener(
"DOMContentLoaded",
()=>{


chargerPresences();



});






function enregistrerPresence(){



let membre =

document.getElementById(
"membre"
).value;



let statut =

document.getElementById(
"statut"
).value;



let justification =

document.getElementById(
"justification"
).value;




let session =

JSON.parse(

localStorage.getItem(
"aigleRoyalSession"
)

);






let presence={


id:
Date.now(),



membre:membre,



statut:statut,



justification:

justification || "Aucune",



auteur:

session ?

session.nom :

"Utilisateur",



date:

new Date()
.toLocaleString("fr-FR"),



validation:

"En attente"



};






presences.unshift(presence);



localStorage.setItem(

"presenceAigle",

JSON.stringify(presences)

);






alert(
"Présence enregistrée"
);



chargerPresences();



}







function chargerPresences(){



presences=

JSON.parse(

localStorage.getItem(
"presenceAigle"
)

)||[];





afficherPresences();



}







function afficherPresences(){



let zone=

document.getElementById(
"listePresences"
);



if(!zone)
return;




zone.innerHTML="";





presences.forEach(

(p)=>{



zone.innerHTML +=

`

<div class="presence-card">


<h3>

${p.membre}

</h3>


<p>

Statut :
<strong>

${p.statut}

</strong>

</p>



<p>

Justification :

${p.justification}

</p>




<p>

Ajouté par :
${p.auteur}

</p>




<p>

Date :
${p.date}

</p>




<p>

Validation :
${p.validation}

</p>



</div>


`;



}

);



}