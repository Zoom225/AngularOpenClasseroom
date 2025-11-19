// Import des décorateurs et modules nécessaires d'Angular
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaceSnap } from '../models/face-snap.model';

/**
 * Composant FaceSnapComponent
 * Ce composant affiche un FaceSnap et permet d'interagir avec (snap/unSnap)
 */
@Component({
  selector: 'app-face-snap',        // Sélecteur CSS pour utiliser ce composant dans les templates
  standalone: true,                  // Composant standalone (ne nécessite pas de NgModule)
  imports: [CommonModule],            // Import du CommonModule pour utiliser les pipes (comme date)
  templateUrl: './face-snap.html',   // Chemin vers le template HTML
  styleUrl: './face-snap.css',       // Chemin vers le fichier de styles CSS
})
export class FaceSnapComponent {
  // Propriété injectable depuis le composant parent grâce au décorateur @Input()
  // Cette propriété reçoit les données du FaceSnap à afficher
  @Input() faceSnap!: FaceSnap;

  // Texte dynamique du bouton qui change selon l'état (snapé ou non)
  snapButtonText!: string;

  // Booléen qui indique si l'utilisateur a déjà "snapé" ce FaceSnap
  userHasSnapped!: boolean;

  /**
   * Constructeur : initialise les valeurs par défaut
   */
  constructor() {
    // Initialisation du texte du bouton à sa valeur par défaut
    this.snapButtonText = 'Oh Snap!';
    // Initialisation de l'état : l'utilisateur n'a pas encore snapé
    this.userHasSnapped = false;
  }

  /**
   * Méthode appelée lors du clic sur le bouton
   * Elle détermine si on doit snap ou unSnap selon l'état actuel
   */
  onSnap(): void {
    if (this.userHasSnapped) {
      // Si l'utilisateur a déjà snapé, on retire le snap
      this.unSnap();
    } else {
      // Sinon, on ajoute un snap
      this.snap();
    }
  }

  /**
   * Méthode pour retirer un snap
   * Décrémente le nombre de snaps et remet le bouton à l'état initial
   */
  unSnap(): void {
    this.faceSnap.snaps--;                    // Décrémente le nombre de snaps
    this.snapButtonText = 'Oh Snap!';         // Remet le texte du bouton à "Oh Snap!"
    this.userHasSnapped = false;              // Indique que l'utilisateur n'a plus snapé
  }

  /**
   * Méthode pour ajouter un snap
   * Incrémente le nombre de snaps et change le texte du bouton
   */
  snap(): void {
    this.faceSnap.snaps++;                    // Incrémente le nombre de snaps
    this.snapButtonText = 'Oops, unSnap!';    // Change le texte du bouton pour permettre de retirer le snap
    this.userHasSnapped = true;               // Indique que l'utilisateur a snapé
  }
}
