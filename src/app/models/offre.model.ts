export interface Offre {
  id: number;
  titre: string;
  datePublication: string;
  dateLimite: string;
  typeOffre: string;
  description: string;
  entreprise?: {
    nom: string;
    adresse?: string; 
    secteur?: string;
  };
}