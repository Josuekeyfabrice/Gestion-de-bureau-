/*=========================================================
 AIGLE ROYAL BUREAUX V2.0
 MODULE CALENDRIER / PLANNING
=========================================================*/


let evenements = JSON.parse(

localStorage.getItem("aigleEvenements")

) || [];





/*=========================================================
 AJOUTER EVENEMENT
=========================================================*/


function ajouterEvenement(){



let titre =
document.getElementById("titreEvenement").value;


let date =
document.getElementById("dateEvenement").value;


let heure =
document.getElementById("heureEvenement").value;


let description =
document.getElementById("descriptionEvenement").value;






if(
titre===""
||
date===""

){


alert(
"Veuillez entrer un titre et une date"
);


return;


}






let evenement={


id:Date.now(),


titre:titre,


date:date,


heure:heure,


description:description


};





evenements.push(evenement);



localStorage.setItem(

"aigleEvenements",

JSON.stringify(evenements)

);




alert(
"Activité ajoutée au calendrier"
);





document.getElementById("titreEvenement").value="";

document.getElementById("descriptionEvenement").value="";



chargerEvenements();



}









/*=========================================================
 AFFICHAGE
=========================================================*/


function chargerEvenements(){



let zone =
document.getElementById("listeEvenements");



if(!zone)return;




zone.innerHTML="";





if(evenements.length===0){


zone.innerHTML=`

<div class="empty-state">

<h2>
Aucune activité programmée
</h2>

<p>
Ajoutez vos réunions et événements internes.
</p>

</div>

`;

return;


}





evenements.sort(
(a,b)=>new Date(a.date)-new Date(b.date)
);







evenements.forEach(e=>{



zone.innerHTML += `



<div class="info-card">


<h3>
📌 ${e.titre}
</h3>


<p>

📅 ${e.date}

<br>

⏰ ${e.heure || "Non défini"}

</p>



<p>

${e.description}

</p>



<button

class="btn btn-danger"

onclick="supprimerEvenement(${e.id})">

Supprimer

</button>



</div>



<br>



`;



});



}







/*=========================================================
 SUPPRESSION
=========================================================*/


function supprimerEvenement(id){



if(!confirm(

"Supprimer cette activité ?"

))

return;




evenements = evenements.filter(

e=>e.id!==id

);





localStorage.setItem(

"aigleEvenements",

JSON.stringify(evenements)

);



chargerEvenements();


}








/*=========================================================
 INITIALISATION
=========================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


chargerEvenements();


}

);