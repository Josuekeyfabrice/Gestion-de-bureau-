/*=========================================================
 AIGLE ROYAL BUREAUX V2.0
 MODULE SALAIRES / PERDIEMS
=========================================================*/


let paiements = JSON.parse(

localStorage.getItem("aiglePaiements")

) || [];





/*=========================================================
 ENREGISTRER PAIEMENT
=========================================================*/


function enregistrerPaiement(){



let nom =
document.getElementById("nomMembre").value;



let type =
document.getElementById("typePaiement").value;



let montant =
document.getElementById("montant").value;



let statut =
document.getElementById("statutPaiement").value;



let description =
document.getElementById("descriptionPaiement").value;





if(
nom===""
||
montant===""

){


alert(
"Veuillez compléter les informations obligatoires"
);


return;

}





let paiement={


id:Date.now(),


nom:nom,


type:type,


montant:Number(montant),


statut:statut,


description:description,


date:new Date().toLocaleString("fr-FR")


};





paiements.unshift(paiement);





localStorage.setItem(

"aiglePaiements",

JSON.stringify(paiements)

);





alert(
"Opération enregistrée avec succès"
);





document.getElementById("nomMembre").value="";

document.getElementById("montant").value="";

document.getElementById("descriptionPaiement").value="";



chargerPaiements();


}







/*=========================================================
 AFFICHAGE
=========================================================*/


function chargerPaiements(){



let tableau =
document.getElementById("listePaiements");



if(!tableau)return;



tableau.innerHTML="";





paiements.forEach(p=>{



tableau.innerHTML += `



<tr>



<td>
${p.date}
</td>



<td>
${p.nom}
</td>




<td>
${p.type}
</td>



<td>
${p.montant}
</td>




<td>


<span class="${
p.statut==="Payé"
?
"badge-success"
:
"badge-warning"

}">

${p.statut}

</span>


</td>




<td>



<button

class="btn btn-danger"

onclick="supprimerPaiement(${p.id})">

🗑

</button>



</td>



</tr>



`;



});



}







/*=========================================================
 SUPPRIMER
=========================================================*/


function supprimerPaiement(id){



if(!confirm(
"Supprimer cette opération ?"
))

return;




paiements = paiements.filter(

p=>p.id!==id

);





localStorage.setItem(

"aiglePaiements",

JSON.stringify(paiements)

);



chargerPaiements();


}








/*=========================================================
 INITIALISATION
=========================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


chargerPaiements();


}

);