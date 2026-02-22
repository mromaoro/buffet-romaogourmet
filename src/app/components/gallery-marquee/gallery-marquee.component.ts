
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-gallery-marquee',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="gallery-marquee">
      <div class="container">
        <div class="header">
          <h3 class="overline">Nossa Galeria</h3>
          <h2 class="headline">Momentos Inesquecíveis</h2>
          <p class="description">Um passeio visual pela nossa cozinha e eventos.</p>
        </div>

        <div class="marquee-wrapper">
          <!-- Column 1: Scrolling Up -->
          <div class="marquee-column">
            <div class="marquee-content scroll-up">
              <img *ngFor="let img of col1Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
              <!-- Duplicate for seamless loop -->
              <img *ngFor="let img of col1Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
            </div>
          </div>

          <!-- Column 2: Scrolling Down -->
          <div class="marquee-column">
            <div class="marquee-content scroll-down">
              <img *ngFor="let img of col2Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
              <!-- Duplicate for seamless loop -->
              <img *ngFor="let img of col2Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
            </div>
          </div>
          
          <!-- Column 3: Scrolling Up (Optional/Mobile hidden maybe, but let's keep it for desktop impact) -->
           <div class="marquee-column desktop-only">
            <div class="marquee-content scroll-up-slow">
              <img *ngFor="let img of col3Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
              <!-- Duplicate for seamless loop -->
              <img *ngFor="let img of col3Images" [src]="img" alt="Romão Gourmet Gallery" loading="lazy">
            </div>
          </div>

        </div>
        
        <div class="overlay-gradient"></div>
      </div>
    </section>
  `,
    styles: [`
    .gallery-marquee {
      padding: 6rem 0;
      background-color: #1A1A1A; /* Dark background for contrast */
      color: #FFF;
      position: relative;
      overflow: hidden;
      height: 800px; /* Fixed height for the window feeling */
    }

    .container {
      max-width: 1400px;
      height: 100%;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .header {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      z-index: 10;
    }

    .overline {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: var(--md-sys-color-tertiary, #C6A87C); /* Gold-ish */
      margin-bottom: 0.5rem;
    }

    .headline {
      font-size: 3rem;
      font-family: 'Playfair Display', serif;
      margin-bottom: 1rem;
      color: #FFF;
    }

    .description {
      color: #CCC;
      font-size: 1.1rem;
    }

    .marquee-wrapper {
      display: flex;
      gap: 2rem;
      justify-content: center;
      height: 100%;
      overflow: hidden;
      /* Masking for top/bottom fade */
      mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
    }

    .marquee-column {
      flex: 1;
      min-width: 250px;
      max-width: 350px;
      position: relative;
    }

    .marquee-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .marquee-content img {
      width: 100%;
      height: auto;
      border-radius: 12px;
      object-fit: cover;
      box-shadow: 0 8px 20px rgba(0,0,0,0.3);
      filter: brightness(0.9);
      transition: filter 0.3s;
    }

    .marquee-content img:hover {
      filter: brightness(1.1);
    }

    /* Animations */
    .scroll-up {
      animation: scrollUp 40s linear infinite;
    }

    .scroll-down {
      animation: scrollDown 45s linear infinite;
    }
    
    .scroll-up-slow {
      animation: scrollUp 50s linear infinite;
    }

    @keyframes scrollUp {
      0% { transform: translateY(0); }
      100% { transform: translateY(-50%); }
    }

    @keyframes scrollDown {
      0% { transform: translateY(-50%); }
      100% { transform: translateY(0); }
    }

    /* Responsive */
    @media (max-width: 900px) {
      .headline { font-size: 2.5rem; }
      .desktop-only { display: none; }
      .gallery-marquee { height: 600px; }
    }
    
    @media (max-width: 600px) {
       .marquee-wrapper { gap: 1rem; }
       .gallery-marquee { height: 500px; }
    }
  `]
})
export class GalleryMarqueeComponent {
    // Using existing assets
    col1Images = [
        'assets/hero_luxury.png',
        'assets/insta_chef.png',
        'assets/insta_wedding.png',
    ];

    col2Images = [
        'assets/insta_buffet.png',
        'assets/insta_dessert.png',
        'assets/insta_pasta.png',
    ];

    col3Images = [
        'assets/insta_wedding.png', // Reusing for 3rd column variation
        'assets/hero_luxury.png',
        'assets/insta_buffet.png',
    ];
}
