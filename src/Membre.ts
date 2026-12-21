import {Role , Utilisateur } from "./IUtilisateur.js";

export class Membre implements Utilisateur{

        nom :string ;
        prenom :string ;    
        email :string ;
        role :Role;
        motPasse :string ;
        connecte:boolean ;
        dateNaisssance?:string;

    
    constructor(nom :string , prenom :string ,email :string ,motPasse :string, connecte:boolean,role :Role){
        this.nom = nom  ;
        this.prenom = prenom ;
        this.email = email ;
        this.role = role ;
        this.motPasse = motPasse;
        this.connecte=false ;

    }
    seConnecte():boolean{
        return this.connecte=true ;

    }
    seDeconnecte():void{
         this.connecte=false ;
    }



}