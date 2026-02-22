
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-location',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="location-section">
      <div class="container">
        <!-- Text Content -->
        <div class="content-box">
          <span class="eyebrow">Onde Estamos</span>
          <h2 class="headline">Da Nossa Casa para a Sua</h2>
          
          <div class="mobility-highlight">
            <div class="icon-group">
              <span class="material-symbols-outlined">beach_access</span>
              <span class="material-symbols-outlined">landscape</span>
              <span class="material-symbols-outlined">home</span>
            </div>
            <p class="highlight-text">
              Realizamos eventos em toda <strong>São Paulo</strong>, <strong>Litoral</strong> e <strong>Interior</strong>.
              Seja na praia, no campo ou na sua residência, levamos toda a estrutura do Romão Gourmet até você.
            </p>
          </div>

          <div class="address-box">
            <h3 class="sub-title">Nossa Sede</h3>
            <p class="address">
              <span class="material-symbols-outlined">location_on</span>
              Rua Campo Era, 93 - Guarulhos, SP<br>
              CEP: 07123-350
            </p>
            <a href="https://maps.google.com/?q=Rua+Campo+Era,+93+-+Guarulhos,+SP" target="_blank" class="map-link">
              Ver no Google Maps <span class="material-symbols-outlined arrow">arrow_forward</span>
            </a>
          </div>
        </div>

        <!-- Map Visual -->
        <div class="map-box">
          <div class="map-frame">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.123456789!2d-46.5!3d-23.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDI0JzAwLjAiUyA0NsKwMzAnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            <!-- Note: Using a generic coordinate iframe or address search iframe is better if API key is not restricted, 
                 but standard embed often requires Key. 
                 Using a direct address search embed format which usually works without key for simple display: -->
            <iframe
              width="100%"
              height="100%"
              frameborder="0"
              style="border:0"
              src="https://www.google.com/maps?q=Rua+Campo+Era,+93,+Guarulhos,+SP&output=embed">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .location-section {
      padding: 6rem 0;
      background-color: var(--md-sys-color-background, #FFF8F0);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .eyebrow {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: var(--md-sys-color-tertiary, #732D1B);
      font-weight: 700;
      display: block;
      margin-bottom: 1rem;
    }

    .headline {
      font-size: 3rem;
      color: var(--md-sys-color-primary, #5A4A42);
      margin-bottom: 2rem;
      font-family: 'Playfair Display', serif;
      line-height: 1.2;
    }

    .mobility-highlight {
      background: #FFFFFF;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      border-left: 4px solid var(--md-sys-color-secondary, #D8A48F);
      margin-bottom: 2.5rem;
    }

    .icon-group {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
      color: var(--md-sys-color-secondary, #D8A48F);
    }

    .highlight-text {
      font-size: 1.1rem;
      color: #666;
      line-height: 1.6;
    }

    .sub-title {
      font-size: 1.25rem;
      color: var(--md-sys-color-primary);
      margin-bottom: 1rem;
      font-weight: 700;
      font-family: 'Jost', sans-serif;
    }

    .address {
      font-size: 1.1rem;
      color: #555;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      line-height: 1.6;
    }

    .address span { color: var(--md-sys-color-tertiary); }

    .map-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--md-sys-color-tertiary);
      font-weight: 700;
      text-decoration: none;
      transition: gap 0.3s;
    }

    .map-link:hover { gap: 0.8rem; }
    .map-link .arrow { font-size: 1.1rem; }

    .map-box {
      height: 450px;
      background: #FFF;
      padding: 1rem;
      border-radius: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      transform: rotate(2deg); /* Stylish tilt */
      transition: transform 0.3s ease;
    }
    
    .map-box:hover {
      transform: rotate(0deg);
    }

    .map-frame {
      width: 100%;
      height: 100%;
      border-radius: 1rem;
      overflow: hidden;
    }

    @media (max-width: 900px) {
      .container {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .mobile-highlight { padding: 1.5rem; }
      .headline { font-size: 2.5rem; }
      .map-box { height: 350px; transform: none; }
    }
  `]
})
export class LocationComponent { }
