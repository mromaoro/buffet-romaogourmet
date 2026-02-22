
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-gallery-marquee-horizontal',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="marquee-container">
      <div class="marquee-content scroll-left">
        <!-- Original Set -->
        <div class="image-set">
          <img *ngFor="let img of images" [src]="img" alt="Delicious Food" loading="lazy">
        </div>
        <!-- Duplicate Set for seamless loop -->
        <div class="image-set">
          <img *ngFor="let img of images" [src]="img" alt="Delicious Food" loading="lazy">
        </div>
      </div>
      <div class="overlay-gradient"></div>
    </div>
  `,
    styles: [`
    :host {
      display: block;
      width: 100%;
      overflow: hidden;
      background-color: #FFF8F0; /* Light cream to match theme */
    }

    .marquee-container {
      position: relative;
      width: 100%;
      height: 200px; /* Slightly taller strip */
      display: flex;
      align-items: center;
      overflow: hidden;
      background: #1A1A1A; /* Dark bg for contrast with images */
    }

    .marquee-content {
      display: flex;
      gap: 0;
      width: fit-content;
    }

    .image-set {
      display: flex;
      gap: 0;
      flex-shrink: 0;
    }

    img {
      height: 200px;
      width: auto;
      object-fit: cover;
      display: block;
      /* Optional: separation or border */
      border-right: 1px solid rgba(255,255,255,0.1);
      filter: brightness(0.9);
      transition: filter 0.3s;
    }

    img:hover {
      filter: brightness(1.1);
      z-index: 2;
    }

    /* Animation */
    .scroll-left {
      animation: scrollLeft 40s linear infinite;
    }

    @keyframes scrollLeft {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Gradients for fading effect */
    .overlay-gradient {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.6) 100%);
      z-index: 5;
    }

    @media (max-width: 768px) {
      .marquee-container { height: 150px; }
      img { height: 150px; }
      .scroll-left { animation-duration: 30s; } /* Faster on smaller screens visually */
    }
  `]
})
export class GalleryMarqueeHorizontalComponent {
    images = [
        'assets/insta_pasta.png',
        'assets/hero_luxury.png',
        'assets/insta_dessert.png',
        'assets/insta_chef.png',
        'assets/insta_buffet.png',
        'assets/insta_wedding.png',
        // Repeat some to ensure enough comfortable width before loop
        'assets/insta_pasta.png',
        'assets/hero_luxury.png',
    ];
}
