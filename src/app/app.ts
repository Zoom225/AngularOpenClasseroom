// Import des modules et composants nécessaires
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaceSnapComponent } from './face-snap/face-snap';
import { FaceSnap } from './models/face-snap.model';

/**
 * Composant racine de l'application
 * C'est le composant principal qui contient toute l'application
 */
@Component({
  selector: 'app-root',              // Sélecteur CSS pour le composant racine
  imports: [CommonModule, FaceSnapComponent],      // Import du CommonModule pour *ngFor et FaceSnapComponent
  templateUrl: './app.html',          // Chemin vers le template HTML
  styleUrl: './app.css'               // Chemin vers le fichier de styles CSS
})
export class App {
  // Tableau dynamique de FaceSnaps pour afficher toutes les instances
  faceSnaps: FaceSnap[] = [];

  /**
   * Constructeur : initialise les données des FaceSnaps
   * Ici, on crée des instances de FaceSnap et on les ajoute au tableau
   */
  constructor() {
    // Création et initialisation de la première instance de FaceSnap
    const snap1 = new FaceSnap();
    snap1.title = 'Archibald';
    snap1.description = 'Mon meilleur ami depuis tout petit !';
    snap1.imageUrl = 'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg';
    snap1.createdAt = new Date('2021-11-04T16:59:20+01:00');
    snap1.snaps = 10;
    this.faceSnaps.push(snap1);
    
    // Création et initialisation de la deuxième instance de FaceSnap (Professeur Angular)
    const snap2 = new FaceSnap();
    snap2.title = 'Mon Professeur Angular';
    snap2.description = 'Mon professeur depuis le début de mon apprentissage !';
    snap2.imageUrl = 'assets/professeur-Angular.jpg.jfif';
    snap2.createdAt = new Date('2021-11-04T16:59:20+01:00');
    snap2.snaps = 8;
    this.faceSnaps.push(snap2);
    
    // Création et initialisation de la troisième instance de FaceSnap
    const snap3 = new FaceSnap();
    snap3.title = 'Archibald';
    snap3.description = 'Mon meilleur ami depuis tout petit !';
    snap3.imageUrl = 'https://cdn.pixabay.com/photo/2025/01/22/11/33/cute-9351912_1280.jpg';
    snap3.createdAt = new Date('2021-11-04T16:59:20+01:00');
    snap3.snaps = 48;
    this.faceSnaps.push(snap3);
  }
}
