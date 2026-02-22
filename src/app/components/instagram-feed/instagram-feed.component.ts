import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import '@material/web/button/outlined-button.js';

@Component({
  selector: 'app-instagram-feed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="instagram-feed">
      <div class="container">
        <div class="header">
          <span class="icon">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" /></svg>
          </span>
          <h2>Siga nosso dia a dia @romaogourmet</h2>
        </div>

        <div class="grid">
          <a href="https://www.instagram.com/p/CS-JBaQLrhV/" target="_blank" class="insta-item item-1">
            <img src="assets/insta_pasta.png" alt="Massa Gourmet">
          </a>
          <a href="https://www.instagram.com/p/CXbHjcQuxhO/" target="_blank" class="insta-item item-2">
            <img src="assets/insta_wedding.png" alt="Casamento Feliz">
          </a>
          <a href="https://www.instagram.com/p/CxL9c6nvojI/" target="_blank" class="insta-item item-3">
            <img src="assets/insta_buffet.png" alt="Buffet Luxuoso">
          </a>
          <a href="https://www.instagram.com/p/C0IKMWcutp9/" target="_blank" class="insta-item item-4">
            <img src="assets/insta_chef.png" alt="Chef Magna">
          </a>
          <a href="https://www.instagram.com/p/C8vNmoEvtxv/" target="_blank" class="insta-item item-5">
            <img src="assets/insta_dessert.png" alt="Sobremesa Fina">
          </a>
        </div>

        <div class="cta">
           <!-- Note: Use CUSTOM_ELEMENTS_SCHEMA in component if using md-outlined-button directly, or just standard anchor for external link -->
           <a href="https://www.instagram.com/romaogourmet" target="_blank" class="insta-btn">
             Ver no Instagram
             <span class="material-symbols-outlined">arrow_outward</span>
           </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .instagram-feed {
      padding: 4rem 0 6rem;
      background-color: var(--md-sys-color-background);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      text-align: center;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      color: var(--md-sys-color-primary);
    }

    .header h2 {
      font-size: 2rem;
      margin: 0;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-template-rows: repeat(2, 250px);
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .insta-item {
      position: relative;
      overflow: hidden;
      border-radius: 1.5rem;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
      cursor: pointer;
    }

    .insta-item:hover {
      transform: scale(1.02);
    }

    .insta-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .item-1 { grid-column: 1 / 3; grid-row: 1 / 3; } /* Large Featured Image */
    .item-2 { grid-column: 3 / 4; grid-row: 1 / 2; }
    .item-3 { grid-column: 4 / 5; grid-row: 1 / 2; }
    .item-4 { grid-column: 3 / 4; grid-row: 2 / 3; }
    .item-5 { grid-column: 4 / 5; grid-row: 2 / 3; }

    .insta-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 2rem;
      border: 2px solid var(--md-sys-color-primary);
      border-radius: 50px;
      color: var(--md-sys-color-primary);
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s;
    }

    .insta-btn:hover {
      background-color: var(--md-sys-color-primary);
      color: #FFF;
    }

    @media (max-width: 768px) {
      .grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr); /* 2 columns on mobile */
        grid-template-rows: auto;
        gap: 1rem;
      }
      /* Reset grid placement for mobile flow */
      .item-1, .item-2, .item-3, .item-4, .item-5 {
        grid-column: auto;
        grid-row: auto;
      }
      /* Featured item spans full width */
      .item-1 {
        grid-column: 1 / -1;
        aspect-ratio: 16/9;
      }
      
      .insta-item { height: 100%; aspect-ratio: 1; }
      .header h2 { font-size: 1.5rem; }
    }
  `]
})
export class InstagramFeedComponent { }
