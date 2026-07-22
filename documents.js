/*=========================================
 AIGLE ROYAL BUREAUX V2.0
 DOCUMENTS FINAL
=========================================*/


let documents=[];



document.addEventListener(
"DOMContentLoaded",
()=>{


chargerDocuments();


document
.getElementById("formDocument")
.addEventListener(
"submit",
publierDocument
);



});







function publierDocument(e){


e.preventDefault();



let fichier =

document
.getElementById(
"fichierDocument"
)
.files[0];



if(!fichier){


alert(
"Veuillez choisir un fichier"
);


return;

}





let lecteur =
new FileReader();




lecteur.onload=function(){



let documentAigle={


id:
Date.now(),



titre:

document
.getElementById("titre")
.value,



categorie:

document
.getElementById("categorie")
.value,



description:

document
.getElementById("description")
.value,



fichier:

lecteur.result,



nomFichier:

fichier.name,



type:

fichier.type,



date:

new Date()
.toLocaleString("fr-FR"),



auteur:

obtenirAuteur()



};




documents.unshift(documentAigle);




localStorage.setItem(

"documentsAigle",

JSON.stringify(documents)

);





alert(
"Document publié avec succès"
);



document
.getElementById("formDocument")
.reset();



chargerDocuments();



};



lecteur.readAsDataURL(fichier);



}







function obtenirAuteur(){


let user =

JSON.parse(

localStorage.getItem(
"aigleRoyalSession"
)

);



return user ?

user.nom :

"Administration";



}







function chargerDocuments(){



documents=

JSON.parse(

localStorage.getItem(
"documentsAigle"
)

)||[];




afficherDocuments();



}








function afficherDocuments(){



let zone =

document.getElementById(
"listeDocuments"
);



zone.innerHTML="";





if(documents.length===0){


zone.innerHTML=

`

<p>

Aucun document publié

</p>

`;


return;

}





documents.forEach(

(doc,index)=>{



zone.innerHTML +=

`

<div class="document-card">


<h3>

<i class="fa fa-file"></i>

${doc.titre}

</h3>



<p>

Catégorie :
${doc.categorie}

</p>




<p>

Auteur :
${doc.auteur}

</p>



<p>

Date :
${doc.date}

</p>





<button onclick="ouvrirDocument(${index})"

class="btn btn-success">

<i class="fa fa-eye"></i>

Ouvrir

</button>





<button onclick="telechargerDocument(${index})"

class="btn btn-primary">

<i class="fa fa-download"></i>

Télécharger

</button>





<button onclick="supprimerDocument(${index})"

class="btn btn-danger">

<i class="fa fa-trash"></i>

Supprimer

</button>



</div>


`;



}



);



}







function ouvrirDocument(index){


let doc =
documents[index];



let nouvelleFenetre =
window.open();



nouvelleFenetre.document.write(

`

<title>${doc.titre}</title>


<iframe

src="${doc.fichier}"

style="
width:100%;
height:95vh;
border:none;
">

</iframe>

`

);



}







function telechargerDocument(index){



let doc =
documents[index];



let lien =
document.createElement("a");


lien.href =
doc.fichier;


lien.download =
doc.nomFichier;


lien.click();



}







function supprimerDocument(index){



if(confirm(
"Supprimer ce document ?"
)){


documents.splice(index,1);



localStorage.setItem(

"documentsAigle",

JSON.stringify(documents)

);



chargerDocuments();


}



}