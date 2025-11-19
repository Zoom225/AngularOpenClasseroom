// Import des modules et composants nécessaires
import { Component } from '@angular/core';
import { FaceSnapComponent } from './face-snap/face-snap';
import { FaceSnap } from './models/face-snap.model';

/**
 * Composant racine de l'application
 * C'est le composant principal qui contient toute l'application
 */
@Component({
  selector: 'app-root',              // Sélecteur CSS pour le composant racine
  imports: [FaceSnapComponent],      // Import du composant FaceSnapComponent pour l'utiliser dans le template
  templateUrl: './app.html',          // Chemin vers le template HTML
  styleUrl: './app.css'               // Chemin vers le fichier de styles CSS
})
export class App {
  // Instance de FaceSnap qui contient les données à afficher
  // Le ! indique que cette propriété sera initialisée (dans le constructeur)
  mySnap!: FaceSnap;

  /**
   * Constructeur : initialise les données du FaceSnap
   * Ici, on crée une instance de FaceSnap et on lui assigne des valeurs
   */
  constructor() {
    // Création d'une nouvelle instance de FaceSnap
    this.mySnap = new FaceSnap();
    
    // Initialisation des propriétés du FaceSnap avec des données d'exemple
    this.mySnap.title = 'Archibald';
    this.mySnap.description = 'Mon meilleur ami depuis tout petit !';
    this.mySnap.createdAt = new Date('2021-11-04T16:59:20+01:00');
    this.mySnap.snaps = 6;
    this.mySnap.imageUrl = 'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg';
  }
}
