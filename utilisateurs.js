/*=========================================
 AIGLE ROYAL BUREAUX V2.0
 UTILISATEURS.JS
=========================================*/


let utilisateurs=[];



document.addEventListener(
"DOMContentLoaded",
()=>{


chargerUtilisateurs();


document
.getElementById("formUtilisateur")
.addEventListener(
"submit",
ajouterUtilisateur
);



});






function chargerUtilisateurs(){



utilisateurs =

JSON.parse(

localStorage.getItem(
"utilisateursAigle"
)

)||[];




afficherUtilisateurs();



}







function ajouterUtilisateur(e){


e.preventDefault();



let fichier =

document.getElementById("photo")
.files[0];




if(fichier){


let reader =
new FileReader();



reader.onload=function(){


enregistrerUtilisateur(
reader.result
);


}



reader.readAsDataURL(fichier);



}

else{


enregistrerUtilisateur(
"image/LOGO-1.jpg"
);


}



}





function enregistrerUtilisateur(photo){



let utilisateur={


id:
Date.now(),


nom:
document.getElementById("nom").value,


email:
document.getElementById("email").value,


password:
document.getElementById("password").value,


fonction:
document.getElementById("fonction").value,


role:
document.getElementById("role").value,


photo:photo,


statut:
"Actif"



};





utilisateurs.push(utilisateur);




localStorage.setItem(

"utilisateursAigle",

JSON.stringify(utilisateurs)

);





alert(
"Utilisateur créé avec succès"
);



document
.getElementById("formUtilisateur")
.reset();



chargerUtilisateurs();



}







function afficherUtilisateurs(){



let tbody =

document.getElementById(
"listeUtilisateurs"
);



if(!tbody)
return;



tbody.innerHTML="";




utilisateurs.forEach(

(user,index)=>{



tbody.innerHTML +=

`

<tr>


<td>

<img src="${user.photo}"

width="45"
height="45"
style="border-radius:50%">

</td>



<td>
${user.nom}
</td>



<td>
${user.email}
</td>



<td>
${user.fonction}
</td>



<td>
${user.role}
</td>



<td>


<button 
class="btn-delete"
onclick="supprimerUtilisateur(${index})">

<i class="fa fa-trash"></i>

</button>


</td>



</tr>

`;



}


);



}






function supprimerUtilisateur(index){


if(confirm("Supprimer cet utilisateur ?")){


utilisateurs.splice(index,1);



localStorage.setItem(

"utilisateursAigle",

JSON.stringify(utilisateurs)

);



chargerUtilisateurs();


}


}