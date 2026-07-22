/*=========================================
 AIGLE ROYAL BUREAUX
 MODULE REUNIONS
=========================================*/


let reunions = JSON.parse(

localStorage.getItem("reunionsAigle")

) || [];





function ajouterReunion(){


let titre =
document.getElementById("titre").value;


let date =
document.getElementById("date").value;


let heure =
document.getElementById("heure").value;


let responsable =
document.getElementById("responsable").value;


let description =
document.getElementById("description").value;



if(
titre==="" ||
date==="" ||
heure===""
){

alert("Veuillez compléter les informations obligatoires");

return;

}




let reunion={


id:Date.now(),


titre:titre,


date:date,


heure:heure,


responsable:responsable,


description:description,



lien:

"https://meet.google.com/new",


creation:

new Date().toLocaleString("fr-FR")


};




reunions.unshift(reunion);



localStorage.setItem(

"reunionsAigle",

JSON.stringify(reunions)

);



alert("Réunion créée avec succès");



viderFormulaire();


afficherReunions();



}




function afficherReunions(){


let zone =
document.getElementById("listeReunions");



if(!zone) return;



zone.innerHTML="";



if(reunions.length===0){


zone.innerHTML=`

<div class="empty-state">

<i class="fa fa-video"></i>

<h2>Aucune réunion</h2>

<p>
Aucune réunion programmée actuellement.
</p>

</div>

`;

return;

}





reunions.forEach(r=>{


zone.innerHTML+=`


<div class="info-card">


<h3>

${r.titre}

</h3>



<p>

📅 ${r.date}

</p>


<p>

⏰ ${r.heure}

</p>


<p>

👤 Responsable :
${r.responsable}

</p>



<p>

${r.description}

</p>



<br>


<a 

href="${r.lien}"

target="_blank"

class="btn btn-success">


<i class="fa fa-video"></i>

Rejoindre Google Meet


</a>



<button

onclick="supprimerReunion(${r.id})"

class="btn btn-danger">


<i class="fa fa-trash"></i>

Supprimer


</button>



</div>


<br>


`;



});


}





function supprimerReunion(id){


if(confirm("Supprimer cette réunion ?")){


reunions =
reunions.filter(r=>r.id!==id);



localStorage.setItem(

"reunionsAigle",

JSON.stringify(reunions)

);



afficherReunions();


}


}





function viderFormulaire(){


document.getElementById("titre").value="";

document.getElementById("date").value="";

document.getElementById("heure").value="";

document.getElementById("responsable").value="";

document.getElementById("description").value="";


}




document.addEventListener(

"DOMContentLoaded",

()=>{


afficherReunions();


}

);