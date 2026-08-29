import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-recruteur-layout',
  standalone: false,
  templateUrl: './recruteur-layout.html',
  styleUrl: './recruteur-layout.css',
})
export class RecruteurLayout implements OnInit {

  darkMode = false;

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('recruteur-theme');

    if (savedTheme === 'dark') {
      this.darkMode = true;
    }
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;

    localStorage.setItem(
      'recruteur-theme',
      this.darkMode ? 'dark' : 'light'
    );
  }
}