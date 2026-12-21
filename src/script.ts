
import { Membre } from "./Membre.js";
import { Utilisateur } from "./IUtilisateur.js";
import  type{ Role} from "./IUtilisateur.js";

//return le bool avec la valeur 
function estUnRoleValide(valeur:string) : valeur is Role {

    return valeur==="Admin"||valeur==="Invite"||valeur==="Membre" ;


}


const inputNom= document.getElementById("nom") as HTMLInputElement;
const inputEmail= document.getElementById("email") as HTMLInputElement;
const inputDate= document.getElementById("dateNaisssance") as HTMLInputElement;
const btnCreer= document.getElementById("btnCreer") as HTMLInputElement;
const divResultat= document.getElementById("resultat") as HTMLInputElement;
const SelectRole= document.getElementById("role") as HTMLInputElement;




//stocker l user actuelle
//si membre ou null 
//null initialise la valeur de depart rn type null 
//null c un type 

let utilisateurActuelle:Membre |null = null ;

function afficherUtilisateur(user:Membre):void{
    const statutClass = user.connecte?"status-connecte":"status-decconnecter";
    const statutTexte = user.connecte?"Connecte":"Deconnecte";
    divResultat.innerHTML=
    `<h2>${user.nom}</h2>
        <p><strong>Email :</strong> ${user.email}</p>
        <p><strong>Rôle :</strong> ${user.role}</p>
        <p><strong>Date de naissance :</strong> ${user.dateNaisssance ?? "Non renseignée"}</p>
        <p><strong>Statut :</strong> <span class="${statutClass}">${statutTexte}</span></p>
        <button id="btnStatut">${user.connecte ? "Se déconnecter" : "Se connecter"}</button>


`
    const btn = document.getElementById("btnStatut") as HTMLButtonElement;
    btn.addEventListener("click",()=>{
        if(user.connecte){
            user.seDeconnecte();
        }else{
            user.seConnecte();
        }
        //actualisation
        afficherUtilisateur(user);
    });
}

btnCreer.addEventListener("click",()=>{
    const nomValue=inputNom.value;
    const emailValue=inputEmail.value;
    const roleValue=SelectRole.value;
    const dateValue=inputDate.value;
    //creation user 
    utilisateurActuelle = new Membre( nomValue,emailValue,roleValue,true,dateValue);
    afficherUtilisateur(utilisateurActuelle);

    inputDate.value="";
    inputEmail.value="";
    inputNom.value="";
        inputNom.value="";
    

});