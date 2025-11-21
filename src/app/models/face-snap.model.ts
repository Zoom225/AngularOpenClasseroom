/**
 * Classe modèle représentant un FaceSnap
 * Cette classe définit la structure des données d'un FaceSnap
 */
export class FaceSnap {
  title!: string;        // Titre du FaceSnap
  description!: string; 
  imageUrl!: string;   // Description du FaceSnap
  createdAt!: Date;      // Date de création du FaceSnap
  snaps!: number;        // Nombre de snaps (likes) reçus
    // URL de l'image du FaceSnap
}

