export type Role ="Admin"|"Membre"|"Invite" ;

export interface Utilisateur{
    nom :string ;
    prenom :string ;    
    email :string ;
    role :Role;
    motPasse :string ;
    connecte:boolean ;
    dateNaisssance?:string;

    seConnecte():boolean;
    seDeconnecte():void;


}
