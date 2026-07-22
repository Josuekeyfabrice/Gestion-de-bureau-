/*=====================================
 AIGLE ROYAL
 SYSTEME LANGUE
=====================================*/


const traductions = {


fr:{


dashboard:"Dashboard",

accueil:"Dashboard",

membres:"Membres",

utilisateurs:"Utilisateurs",

presences:"Présences",

rapports:"Rapports",

emails:"Emails",

reunions:"Réunions",

documents:"Documents",

messages:"Messages",

salaires:"Salaires",

calendrier:"Calendrier",

profil:"Profil",

parametres:"Paramètres",

actions:"Actions rapides",

activites:"Activités récentes"



},





en:{


dashboard:"Dashboard",

accueil:"Dashboard",

membres:"Members",

utilisateurs:"Users",

presences:"Attendance",

rapports:"Reports",

emails:"Emails",

reunions:"Meetings",

documents:"Documents",

messages:"Messages",

salaires:"Salaries",

calendrier:"Calendar",

profil:"Profile",

parametres:"Settings",

actions:"Quick actions",

activites:"Recent activities"



},






es:{


dashboard:"Panel",

accueil:"Inicio",

membres:"Miembros",

utilisateurs:"Usuarios",

presences:"Presencias",

rapports:"Informes",

emails:"Correos",

reunions:"Reuniones",

documents:"Documentos",

messages:"Mensajes",

salaires:"Salarios",

calendrier:"Calendario",

profil:"Perfil",

parametres:"Configuración",

actions:"Acciones rápidas",

activites:"Actividades recientes"



}


};







document.addEventListener(

"DOMContentLoaded",

()=>{


let langue =

localStorage.getItem(
"langueAigle"
)

||"fr";





changerLangue(langue);




let select =

document.getElementById(
"selectLangue"
);



if(select){



select.value=langue;



select.addEventListener(

"change",

()=>{


changerLangue(
select.value
);



}

);



}



});








function changerLangue(langue){



localStorage.setItem(

"langueAigle",

langue

);





document
.querySelectorAll(
"[data-lang]"
)

.forEach(

(element)=>{



let cle=

element.getAttribute(
"data-lang"
);




if(

traductions[langue][cle]

)

{

element.textContent=

traductions[langue][cle];


}



}



);



}