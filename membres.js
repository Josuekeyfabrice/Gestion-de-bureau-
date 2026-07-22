/*=========================================================
 AIGLE ROYAL BUREAUX
 MODULE MEMBRES
=========================================================*/


let membres = JSON.parse(

localStorage.getItem(
CONFIG.storage.membres
)

) || [];





function afficherMembres(){


const tableau =
document.getElementById(
"tableMembres"
);



tableau.innerHTML="";



membres.forEach((membre,index)=>{



tableau.innerHTML += `


<tr>


<td>${membre.nom}</td>


<td>${membre.fonction}</td>


<td>${membre.telephone}</td>


<td>

<a href="mailto:${membre.email}">

${membre.email}

</a>

</td>


<td>


<div class="table-actions">


<button class="btn-edit"
onclick="modifierMembre(${index})">

<i class="fas fa-edit"></i>

</button>



<button class="btn-delete"
onclick="supprimerMembre(${index})">

<i class="fas fa-trash"></i>

</button>


</div>


</td>


</tr>


`;



});



}





function ajouterMembre(){



let membre={


id:Date.now(),


nom:
document.getElementById("nom").value,


fonction:
document.getElementById("fonction").value,


telephone:
document.getElementById("telephone").value,


email:
document.getElementById("email").value,


date:
new Date().toLocaleDateString("fr-FR")


};





if(!membre.nom){


alert(
"Veuillez entrer le nom"
);


return;


}




membres.push(membre);



localStorage.setItem(

CONFIG.storage.membres,

JSON.stringify(membres)

);




afficherMembres();



document.querySelectorAll(
"input"
)
.forEach(input=>input.value="");



}





function supprimerMembre(index){



if(confirm(
"Supprimer ce membre ?"
)){



membres.splice(index,1);



localStorage.setItem(

CONFIG.storage.membres,

JSON.stringify(membres)

);



afficherMembres();


}



}






function modifierMembre(index){



let membre =
membres[index];



let nouveauNom =
prompt(
"Nom",
membre.nom
);



if(nouveauNom){


membre.nom =
nouveauNom;


localStorage.setItem(

CONFIG.storage.membres,

JSON.stringify(membres)

);



afficherMembres();


}



}






document
.getElementById("recherche")
?.addEventListener(
"input",
function(){



let valeur =
this.value.toLowerCase();



document
.querySelectorAll(
"#tableMembres tr"
)
.forEach(ligne=>{


ligne.style.display =

ligne.innerText
.toLowerCase()
.includes(valeur)

?

""

:

"none";


});



});







document.addEventListener(
"DOMContentLoaded",
afficherMembres
);