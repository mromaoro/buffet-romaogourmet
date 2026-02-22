
import { Component, HostListener, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import '@material/web/button/elevated-button.js';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <header [class.visible]="isVisible()">
      <div class="container">
        <div class="logo">
          <img src="assets/logo.png" alt="Romão Gourmet" />
        </div>
        <nav>
          <!-- Material Web Button -->
          <md-elevated-button href="#contato">Planejar Sonho</md-elevated-button>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    header {
      position: fixed;
      top: -100px; /* Hidden above viewport initially */
      left: 0;
      width: 100%;
      z-index: 1000;
      padding: 0.5rem 0;
      transition: top 0.4s ease, background-color 0.3s ease;
      background-color: transparent;
    }

    header.visible {
      top: 0; /* Slide in */
      background-color: rgba(249, 230, 207, 0.95); /* Antique White transparent */
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(115, 45, 27, 0.05);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo img {
      height: 50px;
      width: auto;
    }

    md-elevated-button {
      --md-elevated-button-container-color: #732D1B;
      --md-elevated-button-label-text-color: #FFFFFF;
      --md-sys-color-primary: #732D1B;
      --md-elevated-button-label-text-type: 700 16px 'Jost', sans-serif;
      color: #FFFFFF;
      background-color: #732D1B;
    }
  `]
})
export class HeaderComponent {
  isVisible = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Show header only after scrolling past Hero (approx 600px height of hero)
    // You can adjust this value to match exact hero height or viewport height
    this.isVisible.set(window.scrollY > 600);
  }
}
