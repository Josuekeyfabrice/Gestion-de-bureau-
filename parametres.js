/*=========================================
 AIGLE ROYAL
 PARAMETRES JS
=========================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


chargerConfiguration();



document
.getElementById(
"formParametres"
)
.addEventListener(
"submit",
sauvegarderConfiguration
);



});








function sauvegarderConfiguration(e){


e.preventDefault();



let config={



nom:

document
.getElementById(
"nomOrganisation"
)
.value,



email:

document
.getElementById(
"emailAdmin"
)
.value,



telephone:

document
.getElementById(
"telephone"
)
.value,



date:

new Date()
.toLocaleString("fr-FR")



};







localStorage.setItem(

"configurationAigle",

JSON.stringify(config)

);





alert(
"Configuration enregistrée"
);




chargerConfiguration();



}







function chargerConfiguration(){



let config=

JSON.parse(

localStorage.getItem(
"configurationAigle"
)

)||{};






if(document.getElementById("nomOrganisation"))

document.getElementById(
"nomOrganisation"
).value =
config.nom || "Aigle Royal Bureaux";





if(document.getElementById("emailAdmin"))

document.getElementById(
"emailAdmin"
).value =
config.email || "";





if(document.getElementById("telephone"))

document.getElementById(
"telephone"
).value =
config.telephone || "";





let zone=

document.getElementById(
"configurationActuelle"
);



if(zone){


zone.innerHTML=

`

<p>
Organisation :
<strong>${config.nom || "Non configuré"}</strong>
</p>


<p>
Email :
${config.email || "-"}
</p>


<p>
Téléphone :
${config.telephone || "-"}
</p>

`;


}



}