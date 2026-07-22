/*====================================================
    AIGLE ROYAL BUREAUX
    RAPPORT MANUEL
====================================================*/


document.addEventListener(
"DOMContentLoaded",
()=>{


let date = document.getElementById(
"dateRapport"
);



if(date){

date.value =
new Date()
.toLocaleDateString(
"fr-FR",
{

weekday:"long",

year:"numeric",

month:"long",

day:"numeric"

}

);

}



});






/*====================================================
        ENREGISTRER RAPPORT
====================================================*/


function enregistrerRapport(){



let titre =

document.getElementById(
"titreRapport"
).value;



let auteur =

document.getElementById(
"auteurRapport"
).value;



let contenu =

document.getElementById(
"contenuRapport"
).value;




if(titre.trim()==="" ||
contenu.trim()===""){


alert(
"Veuillez remplir le titre et le contenu du rapport."
);


return;


}






let rapports =

JSON.parse(

localStorage.getItem(
"rapportsAigle"
)

)||[];






let rapport = {


id:

Date.now(),



titre:titre,



auteur:auteur,



date:

new Date()
.toLocaleDateString(
"fr-FR"
),



contenu:contenu



};






rapports.push(
rapport
);






localStorage.setItem(

"rapportsAigle",

JSON.stringify(
rapports
)

);






alert(

"Rapport enregistré avec succès."

);



}





/*====================================================
        IMPRESSION PDF
====================================================*/


function imprimerRapport(){



let titre =

document.getElementById(
"titreRapport"
).value;



let contenu =

document.getElementById(
"contenuRapport"
).value;



let auteur =

document.getElementById(
"auteurRapport"
).value;




let fenetre =

window.open(
"",
"",
"width=900,height=700"
);





fenetre.document.write(`


<html>

<head>

<title>Rapport Aigle Royal</title>


<style>


body{

font-family:Arial;

padding:40px;

}


h1{

text-align:center;

color:#1565C0;

}


.date{

color:#666;

margin-bottom:20px;

}


.contenu{

white-space:pre-line;

line-height:1.8;

}



.footer{

margin-top:50px;

text-align:center;

}


</style>


</head>


<body>



<h1>

AIGLE ROYAL BUREAUX

</h1>



<h2>

${titre}

</h2>



<p class="date">

Date :
${new Date().toLocaleDateString("fr-FR")}

</p>



<div class="contenu">

${contenu}

</div>



<br><br>


<p>

Auteur :

<strong>

${auteur}

</strong>

</p>



<div class="footer">

© Aigle Royal Bureaux

</div>



</body>


</html>


`);





fenetre.document.close();



fenetre.print();



}





/*====================================================
        ENVOI EMAIL
====================================================*/


function envoyerRapportEmail(){



let titre =

document.getElementById(
"titreRapport"
).value;



let contenu =

document.getElementById(
"contenuRapport"
).value;




let email =

prompt(
"Entrer l'adresse email du destinataire"
);




if(!email){

return;

}




let sujet =

encodeURIComponent(
titre
);



let message =

encodeURIComponent(
contenu
);




window.location.href =

`mailto:${email}?subject=${sujet}&body=${message}`;



}