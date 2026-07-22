/*=========================================
 AIGLE ROYAL BUREAUX V2.0
 MESSAGES INTERNES
=========================================*/


let messages=[];



document.addEventListener(

"DOMContentLoaded",

()=>{


chargerMembres();


chargerMessages();



document
.getElementById("formMessage")
.addEventListener(
"submit",
envoyerMessage
);



initialiserAudio();



});







function chargerMembres(){



let utilisateurs =

JSON.parse(

localStorage.getItem(
"utilisateursAigle"
)

)||[];




let select =

document.getElementById(
"destinataire"
);



utilisateurs.forEach(

(user)=>{


select.innerHTML +=

`

<option value="${user.email}">

${user.nom}

</option>

`;



}



);



}









function envoyerMessage(e){


e.preventDefault();



let session =

JSON.parse(

localStorage.getItem(
"aigleRoyalSession"
)

);



let fichier =

document
.getElementById("fichierMessage")
.files[0];




if(fichier){


let reader = new FileReader();



reader.onload=function(){

sauvegarderMessage(
reader.result
);

};


reader.readAsDataURL(fichier);



}

else{


sauvegarderMessage(
null
);


}




}







function sauvegarderMessage(fichier){



let message={


id:
Date.now(),


expediteur:

session ? session.nom : "Utilisateur",


destinataire:

document.getElementById(
"destinataire"
).value,



contenu:

document.getElementById(
"contenuMessage"
).value,



fichier:fichier,


date:

new Date()
.toLocaleString("fr-FR")



};





messages.push(message);




localStorage.setItem(

"messagesAigle",

JSON.stringify(messages)

);




alert(
"Message envoyé"
);



document
.getElementById("formMessage")
.reset();



chargerMessages();



}







function chargerMessages(){



messages=

JSON.parse(

localStorage.getItem(
"messagesAigle"
)

)||[];




let zone =

document.getElementById(
"listeMessages"
);



zone.innerHTML="";




messages
.reverse()
.forEach(

(msg)=>{



zone.innerHTML +=

`

<div class="message-box">


<strong>

${msg.expediteur}

</strong>


<p>

${msg.contenu}

</p>



<small>

${msg.date}

</small>



${msg.fichier ?

`
<br>

<a href="${msg.fichier}" target="_blank">

Ouvrir fichier

</a>

`
:""}



</div>

`;



}



);



}








/*==============================
 AUDIO
==============================*/


let recorder;

let morceaux=[];



function initialiserAudio(){



let start =
document.getElementById(
"startAudio"
);



let stop =
document.getElementById(
"stopAudio"
);



start.onclick=async()=>{



let stream =

await navigator.mediaDevices.getUserMedia(
{
audio:true
}
);



recorder =
new MediaRecorder(stream);



morceaux=[];



recorder.ondataavailable=e=>{

morceaux.push(e.data);

};



recorder.start();



start.disabled=true;

stop.disabled=false;



};






stop.onclick=()=>{


recorder.stop();



recorder.onstop=()=>{


let audio =

new Blob(
morceaux,
{
type:"audio/webm"
}
);



let url =

URL.createObjectURL(audio);



document
.getElementById(
"audioLecture"
)
.src=url;



};



start.disabled=false;

stop.disabled=true;



};



}