// ============================================================
// ENTREPRISE
// ============================================================

export interface Entreprise {
  id: number;
  nom: string;
  secteur?: string | null;
  adresse?: string | null;
  telephone?: string | null;
  email?: string | null;
  siteweb?: string | null;
  description?: string | null;
  logo?: string | null;
  statut?: string;
  verifiee?: boolean;
  created_at?: string;
  updated_at?: string;
}


// ============================================================
// COMPETENCE D'UNE OFFRE
// ============================================================


export interface CompetenceOffre {
  id: number;
  competence: number;
  competenceNom: string;
  niveauRequis: string;
  estObligatoire: boolean;
}

export interface Offre {
  id: number;

  titre: string;
  description: string;

  typeOffre: string;
  localisation: string;

  salaireMin?: number;
  salaireMax?: number;

  deviseSalaire: string;

  datePublication: string;
  dateLimite: string;

  statut: string;

  entreprise: number;

  entrepriseDetail: Entreprise;

  recruteur: number;

  recruteurNom: string;

  competences: CompetenceOffre[];

  created_at: string;
  updated_at: string;
}