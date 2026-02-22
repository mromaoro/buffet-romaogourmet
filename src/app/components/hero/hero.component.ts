import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, style, animate, transition } from '@angular/animations';
import '@material/web/button/filled-button.js';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ],
  template: `
    <section class="hero">
      <div class="hero-bg">
        <img src="assets/hero_luxury.png" alt="Luxury Buffet Table" />
      </div>
      <div class="overlay"></div>
      <div class="content">
        <h2 @fadeInUp class="subtitle">Extensão da sua casa</h2>
        <h1 @fadeInUp class="title">Romão Gourmet</h1>
        <p @fadeInUp class="description">
          Cozinhar é um ato de amar. Levamos a hospitalidade genuína e o sabor da comida feita na hora para celebrar a sua história.
        </p>
        <div @fadeInUp class="cta">
          <md-filled-button>Planejar meu Sonho</md-filled-button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      height: 90vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #fff;
      overflow: hidden;
    }

    .hero-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
    }

    .hero-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      /* Optional: Add a subtle scaling animation or just keep it static for sharpness */
      transform: scale(1); 
      transition: transform 10s ease;
    }

    .hero:hover .hero-bg img {
      /* transform: scale(1.05);  Optional: subtle zoom on hover */
    }

    .hero::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 150px;
      background: linear-gradient(to top, var(--md-sys-color-background), transparent);
      pointer-events: none;
      z-index: 1;
    }

    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(rgba(44, 24, 16, 0.3), rgba(60, 30, 20, 0.5)); /* Slightly lighter overlay for better visibility */
      z-index: 1;
    }

    .content {
      position: relative;
      z-index: 2;
      padding: 0 1.5rem;
      max-width: 800px;
    }

    .subtitle {
      font-family: 'Jost', sans-serif;
      font-weight: 500;
      font-style: italic;
      font-size: 2rem;
      margin-bottom: 0.5rem;
      color: var(--md-sys-color-background); /* Antique White */
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }

    .title {
      font-family: 'Jost', sans-serif;
      font-weight: 700;
      font-size: 5rem;
      line-height: 1;
      margin: 0 0 1.5rem 0;
      letter-spacing: -2px;
      text-shadow: 0 4px 30px rgba(0,0,0,0.4);
    }

    .description {
      font-size: 1.25rem;
      font-weight: 300;
      margin-bottom: 2.5rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
      text-shadow: 0 2px 5px rgba(0,0,0,0.5);
    }

    md-filled-button {
      --md-filled-button-container-color: #732D1B; /* Saddle Brown */
      --md-filled-button-label-text-color: #FFFFFF; /* White */
      --md-sys-color-primary: #FFFFFF; /* Ripple */
      --md-filled-button-label-text-type: 700 18px 'Jost', sans-serif;
      transform: scale(1.2);
      /* Force standard styles just in case */
      color: #FFFFFF;
      background-color: #732D1B;
    }

    @media (max-width: 768px) {
      .title { font-size: 3.5rem; }
      .subtitle { font-size: 1.5rem; }
    }
  `]
})
export class HeroComponent { }
