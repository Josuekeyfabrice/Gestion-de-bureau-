/*=====================================
 AIGLE ROYAL BUREAUX
 EMAILS.JS
=====================================*/


let emails=[];



document.addEventListener(
"DOMContentLoaded",
()=>{


chargerDestinataires();

chargerEmails();


document
.getElementById("formEmail")
.addEventListener(
"submit",
envoyerEmail
);


});







function chargerDestinataires(){


let utilisateurs =

JSON.parse(
localStorage.getItem(
"utilisateursAigle"
)

)||[];




let select =
document.getElementById(
"destinataireEmail"
);




utilisateurs.forEach(user=>{


select.innerHTML +=`

<option value="${user.email}">

${user.nom}

</option>


`;



});


}








function envoyerEmail(e){


e.preventDefault();



let email =

document
.getElementById(
"destinataireEmail"
).value;



let sujet =

document
.getElementById(
"sujetEmail"
).value;



let message =

document
.getElementById(
"messageEmail"
).value;






/* OUVERTURE APPLICATION EMAIL */


window.location.href =

"mailto:"
+
email
+
"?subject="
+
encodeURIComponent(sujet)
+
"&body="
+
encodeURIComponent(message);







let historique={


id:Date.now(),


destinataire:email,


sujet:sujet,


message:message,


date:

new Date()
.toLocaleString("fr-FR")

};



emails.unshift(historique);



localStorage.setItem(

"emailsAigle",

JSON.stringify(emails)

);





chargerEmails();



}









function chargerEmails(){



emails =

JSON.parse(

localStorage.getItem(
"emailsAigle"
)

)||[];




let zone=

document.getElementById(
"historiqueEmails"
);



if(!zone)return;




zone.innerHTML="";




emails.forEach(mail=>{


zone.innerHTML +=`

<div class="email-card">


<h3>

<i class="fa fa-envelope"></i>

${mail.sujet}

</h3>


<p>
À :
${mail.destinataire}
</p>


<p>
${mail.message}
</p>



<small>

${mail.date}

</small>



</div>

`;


});


}