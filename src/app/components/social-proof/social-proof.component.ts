import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-social-proof',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="social-proof">
      <div class="container">
        
        <div class="section-title">
          <h2>Reconhecimento no 
            <img src="assets/casamentos-recommended.png" alt="Recomendado Casamentos.com.br" class="brand-logo" />
          </h2>
          <p class="subtitle">A opinião de quem já viveu o sonho com a gente</p>
        </div>

        <!-- Summary Header -->
        <div class="summary-header">
          <div class="score-box">
            <span class="score">4.9</span>
            <div class="stars">
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
            </div>
            <span class="status">Excelente</span>
            <span class="count">9 opiniões</span>
          </div>
          
          <div class="awards-display">
             <!-- 2025 Award -->
             <a href="https://www.casamentos.com.br/buffet-casamento/romao-gourmet--e377945" target="_blank" title="Romão Gourmet, Ganhador Casamentos Awards 2025">
                <img src="https://cdn1.casamentos.com.br/img/badges/2025/badge-weddingawards_pt_BR.jpg" alt="Casamentos Awards 2025" class="official-badge">
             </a>
             
             <!-- 2024 Award -->
             <a href="https://www.casamentos.com.br/buffet-casamento/romao-gourmet--e377945" target="_blank" title="Romão Gourmet, Ganhador Casamentos Awards 2024">
                <img src="https://cdn1.casamentos.com.br/img/badges/2024/badge-weddingawards_pt_BR.jpg" alt="Casamentos Awards 2024" class="official-badge">
             </a>
          </div>
        </div>

        <!-- Testimonials Grid -->
        <div class="testimonials-grid">
          <!-- Larissa -->
          <div class="testimonial-card">
            <div class="card-header">
              <span class="author-name">Larissa</span>
              <span class="date">12/12/2024</span>
            </div>
            <div class="rating">
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="score-val">5.0</span>
            </div>
            <h4 class="card-title">Comida deliciosa e boa organização!</h4>
            <p class="text">
              "Contratei a equipe da Romão e não me arrependi de nada! Comida deliciosa e muito profissionalismo. Todos elogiaram o buffet!"
            </p>
          </div>

          <!-- Gustavo -->
          <div class="testimonial-card">
            <div class="card-header">
              <span class="author-name">Gustavo</span>
              <span class="date">11/12/2024</span>
            </div>
            <div class="rating">
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="score-val">5.0</span>
            </div>
            <h4 class="card-title">Super recomendo</h4>
            <p class="text">
              "Tudo estava maravilhoso como nós tinhamos combinado. Todos os convidados amaram o que foi servido. Serviço de excelência e muito personalizável."
            </p>
          </div>

          <!-- Juliana -->
          <div class="testimonial-card">
            <div class="card-header">
              <span class="author-name">Juliana</span>
              <span class="date">24/06/2024</span>
            </div>
            <div class="rating">
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="material-symbols-outlined filled">star</span>
              <span class="score-val">5.0</span>
            </div>
            <h4 class="card-title">Esplêndido</h4>
            <p class="text">
              "Sem sombra de dúvidas, foi a melhor comida que já comi em minha vida. Magna foi sensacional, desde a degustação até o pós casamento."
            </p>
          </div>
        </div>

        <div class="actions">
          <a href="https://www.casamentos.com.br/buffet-casamento/romao-gourmet--e377945" target="_blank" class="review-link">
            Ler todas as opiniões no 
            <img src="assets/casamentos-recommended.png" alt="Casamentos.com.br" class="link-logo" />
            <span class="material-symbols-outlined">open_in_new</span>
          </a>
        </div>

      </div>
    </section>
  `,
  styles: [`
    .social-proof {
      padding: 4rem 0; /* Reduced from 6rem */
      background-color: #FFF8F0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .section-title {
      text-align: center;
      margin-bottom: 2rem; /* Reduced from 3rem */
    }

    .section-title h2 {
      font-size: 2rem; /* Slightly smaller for mobile scaling */
      color: var(--md-sys-color-primary);
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .brand-logo {
      height: 75px; /* Adjusted magnitude */
      width: auto;
      vertical-align: middle;
      margin-top: -4px;
    }

    .section-title .subtitle {
      font-size: 1.1rem;
      color: #5A4A42;
      font-weight: 400;
    }

    /* Summary & Awards Header */
    .summary-header {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem; /* Reduced from 4rem */
      margin-bottom: 3rem; /* Reduced from 4rem */
      flex-wrap: wrap;
    }

    .score-box {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .score {
      font-size: 3.5rem; /* Slightly compacted */
      font-weight: 700;
      color: var(--md-sys-color-primary);
      line-height: 1;
    }

    .stars {
      display: flex;
      gap: 4px;
      margin: 0.5rem 0;
      color: #FDB931;
    }
    
    .stars .material-symbols-outlined.filled {
      font-variation-settings: 'FILL' 1;
    }

    .status { font-size: 1.25rem; font-weight: 700; color: #2C1810; }
    .count { color: #5A4A42; margin-bottom: 0.5rem; }
    
    .recommended-badge {
      max-width: 180px;
      height: auto;
      margin-top: 0.5rem;
      border-radius: 4px;
    }

    .awards-display {
      display: flex;
      gap: 1rem; /* Reduced gap */
    }

    .official-badge {
      width: 110px; /* Slightly smaller for mobile fit */
      height: 110px;
      object-fit: contain;
      /* Usually these come as white squares with the circle inside. 
         We can make them circular or keep them as is. 
         Let's add a slight rotation/hover effect for polish. */
      transition: transform 0.3s;
      mix-blend-mode: multiply; /* Blends the white background of the jpg into the section bg */
    }

    .official-badge:hover {
      transform: scale(1.05);
    }

    /* Clean up old badge styles if unused, but keeping them safe doesn't hurt */
    .award-badge, .award-badge.secondary, .trophy, .year, .platform, .badge-logo {
       display: none; 
    }

    .link-logo {
      height: 60px; /* Taller for legibility */
      width: auto; /* Auto width to preserve aspect ratio */
      vertical-align: middle;
      margin: 0 8px; /* Added horizontal spacing */
    }

    /* Testimonials Grid */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* Smaller min-width */
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .testimonial-card {
      background: #FFFFFF;
      padding: 1.5rem; /* Reduced padding */
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      border: 1px solid rgba(115, 45, 27, 0.05);
      display: flex;
      flex-direction: column;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.5rem;
    }

    .author-name {
      font-family: 'Jost', sans-serif;
      font-weight: 700;
      color: #2C1810;
      font-size: 1rem;
    }

    .date {
      font-size: 0.75rem;
      color: #888;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 2px;
      color: #FDB931;
      margin-bottom: 0.75rem;
    }
    
    .rating .material-symbols-outlined { font-size: 18px; font-variation-settings: 'FILL' 1; }
    .score-val { color: #2C1810; font-weight: 700; font-size: 0.9rem; margin-left: 0.5rem; }

    .card-title {
      font-weight: 700;
      margin: 0 0 0.5rem 0;
      color: var(--md-sys-color-primary);
      font-size: 1.1rem;
    }

    .text {
      font-style: italic;
      color: #5A4A42;
      line-height: 1.4;
      font-size: 0.9rem;
    }

    .actions { 
      text-align: center;
      margin-top: 1rem;
    }

    .review-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--md-sys-color-primary);
      text-decoration: none;
      font-weight: 600;
      border-bottom: 2px solid transparent;
      transition: all 0.3s;
      flex-wrap: wrap; /* Allow wrapping on small screens */
      justify-content: center;
    }

    .review-link:hover {
      border-bottom-color: var(--md-sys-color-primary);
    }

    @media (max-width: 768px) {
      .social-proof { padding: 3rem 0; }
      .section-title h2 { font-size: 1.75rem; }
      .brand-logo { height: 50px; }
      .summary-header { flex-direction: column; gap: 2rem; }
      .testimonials-grid { grid-template-columns: 1fr; }
      .official-badge { width: 100px; height: 100px; }
    }
  `]
})
export class SocialProofComponent { }
