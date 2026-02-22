
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery-marquee-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="services-marquee">
      <div class="header-center">
        <span class="eyebrow">Nossa Versatilidade</span>
        <h2 class="headline">Exelência em Todo Tipo de Evento</h2>
      </div>

      <div class="marquee-container">
        <div class="marquee-content scroll-left">
          <!-- Set 1 -->
          <div class="service-card" *ngFor="let item of services">
            <img [src]="item.image" [alt]="item.title" loading="lazy">
            <div class="overlay">
              <h3>{{ item.title }}</h3>
              <p>{{ item.subtitle }}</p>
            </div>
          </div>
          <!-- Set 2 (Duplicate for loop) -->
          <div class="service-card" *ngFor="let item of services">
            <img [src]="item.image" [alt]="item.title" loading="lazy">
            <div class="overlay">
              <h3>{{ item.title }}</h3>
              <p>{{ item.subtitle }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services-marquee {
      padding: 6rem 0;
      background-color: #FFF;
      overflow: hidden;
    }

    .header-center {
      text-align: center;
      margin-bottom: 3rem;
      padding: 0 1.5rem;
    }

    .eyebrow {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: var(--md-sys-color-tertiary, #732D1B);
      font-weight: 700;
      display: block;
      margin-bottom: 0.5rem;
    }

    .headline {
      font-size: 2.5rem;
      color: var(--md-sys-color-primary);
      font-family: 'Playfair Display', serif;
    }

    .marquee-container {
      width: 100%;
      overflow: hidden;
      position: relative;
    }

    .marquee-content {
      display: flex;
      width: fit-content;
      gap: 1.5rem;
      padding-left: 1.5rem; /* Initial offset */
    }

    .service-card {
      position: relative;
      width: 300px; /* Fixed width for cards */
      height: 400px;
      flex-shrink: 0;
      border-radius: 12px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .service-card:hover {
      transform: translateY(-10px);
    }

    .service-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .service-card:hover img {
      transform: scale(1.1);
    }

    .overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 2rem 1.5rem;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      color: #FFF;
      transform: translateY(0);
      transition: transform 0.3s ease;
    }

    .service-card h3 {
      font-size: 1.5rem;
      font-family: 'Playfair Display', serif;
      margin-bottom: 0.5rem;
      color: #FFF; /* Ensure white text */
    }

    .service-card p {
      font-size: 0.9rem;
      opacity: 0.9;
      color: #EEE;
    }

    /* Animation */
    .scroll-left {
      animation: scroll 40s linear infinite;
    }

    .marquee-container:hover .scroll-left {
      animation-play-state: paused;
    }

    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); } /* Scrolls half width (one set) */
    }

    @media (max-width: 768px) {
      .headline { font-size: 2rem; }
      .service-card { width: 250px; height: 350px; }
    }
  `]
})
export class GalleryMarqueeServicesComponent {
  services = [
    { title: 'Casamentos', subtitle: 'Cerimônias inesquecíveis', image: 'assets/hero_luxury.png' },
    { title: 'Corporativo', subtitle: 'Coffee breaks & Almoços', image: 'assets/insta_buffet.png' },
    { title: 'Aniversários', subtitle: 'Celebrações em família', image: 'assets/insta_wedding.png' }, // Fallback if not exists
    { title: 'Debutantes', subtitle: 'Sonhos de 15 anos', image: 'assets/insta_wedding.png' }, // Reusing wedding for elegance
    { title: 'Em Casa', subtitle: 'O Chef na sua cozinha', image: 'assets/insta_chef.png' },
    { title: 'Bodas', subtitle: 'Renovação de votos', image: 'assets/insta_dessert.png' },
  ];
}
