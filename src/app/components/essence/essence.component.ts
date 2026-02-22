import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import '@material/web/icon/icon.js';

@Component({
  selector: 'app-essence',
  standalone: true,
  imports: [CommonModule],
  schemas: [],
  template: `
    <section class="essence">
      <div class="container">
        <div class="grid">
          <!-- Text Content -->
          <div class="story-wrapper">
            <span class="eyebrow">Nossa Essência</span>
            <h2 class="headline">Mais que um Buffet, uma <span class="highlight">extensão da sua casa</span>.</h2>
            
            <div class="text-content">
              <p>
                O Romão Gourmet carrega muito mais do que um nome; carrega um legado. Nascida do orgulho de Magna Romão pelo sobrenome de seu pai, a marca é a evolução de uma história que começou com bolos afetivos em festas de família e ganhou força no voluntariado da igreja, onde Magna aprendeu a arte de cozinhar para multidões sem perder o tempero de casa.
              </p>
              <p>
                Não nascemos em uma sala de reuniões, mas na cozinha, entre a dedicação e a alegria de servir. Hoje, transformamos essa paixão em um buffet volante de alta gastronomia, onde a fartura e o requinte são inegociáveis.
              </p>
            </div>

          </div>

          <!-- Features/Values Cards -->
          <div class="cards-wrapper">
            <div class="feature-card">
              <div class="icon-box">
                <span class="material-symbols-outlined">eco</span>
              </div>
              <div class="card-text">
                <h3>Frescor Absoluto</h3>
                <p>Dizemos NÃO aos congelados. Tudo é preparado no local do evento.</p>
              </div>
            </div>

            <div class="feature-card highlight-card">
              <div class="icon-box">
                <span class="material-symbols-outlined">favorite</span>
              </div>
              <div class="card-text">
                <h3>Sabor Natural</h3>
                <p>Sucos 100% da fruta. O melhor tempero é a qualidade e o amor.</p>
              </div>
            </div>

            <div class="feature-card">
              <div class="icon-box">
                <span class="material-symbols-outlined">home</span>
              </div>
              <div class="card-text">
                <h3>Cozinha Afetiva</h3>
                <p>Receitas de família servidas em grande escala com requinte.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .essence {
      padding: 8rem 0;
      background: linear-gradient(to bottom, #FFF8F0 0%, #FFFFFF 100%);
      position: relative;
      overflow: hidden;
    }

    /* Subtle Pattern Background */
    .essence::before {
      content: '';
      position: absolute;
      top: 0; right: 0;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(115, 45, 27, 0.03) 0%, transparent 70%);
      transform: translate(30%, -30%);
      border-radius: 50%;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      position: relative;
      z-index: 1;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }

    /* Left Column: Story */
    .story-wrapper {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .eyebrow {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: var(--md-sys-color-tertiary, #732D1B);
      font-weight: 700;
      display: block;
    }

    .headline {
      font-size: 3.5rem;
      line-height: 1.1;
      color: var(--md-sys-color-primary);
      margin: 0;
      font-family: 'Jost', sans-serif;
    }

    .headline .highlight {
      font-family: 'Playfair Display', serif; /* Or italic style if font not loaded */
      font-style: italic;
      color: var(--md-sys-color-secondary);
      font-weight: 400;
    }

    .text-content p {
      font-size: 1.1rem;
      line-height: 1.8;
      color: #5A4A42;
      margin-bottom: 1.5rem;
    }

    .quote-box {
      margin-top: 1rem;
      padding: 2rem;
      background: #FFFFFF;
      border-left: 4px solid var(--md-sys-color-secondary);
      border-radius: 0 16px 16px 0;
      position: relative;
      box-shadow: 0 10px 40px -10px rgba(115, 45, 27, 0.08);
      transition: transform 0.3s ease;
    }

    .quote-box:hover {
      transform: translateX(10px);
    }

    .quote-icon {
      position: absolute;
      top: -10px;
      left: 10px;
      font-size: 2rem;
      color: var(--md-sys-color-secondary);
      background: #FFF;
      padding: 0 5px;
    }

    .quote-box p {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 500;
      color: var(--md-sys-color-primary);
      font-style: italic;
      line-height: 1.6;
    }

    /* Right Column: Cards */
    .cards-wrapper {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .feature-card {
      background: #FFFFFF;
      padding: 2rem;
      border-radius: 16px;
      display: flex;
      align-items: center;
      gap: 1.5rem;
      border: 1px solid rgba(115, 45, 27, 0.05);
      box-shadow: 0 4px 20px rgba(0,0,0,0.03);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      position: relative;
      overflow: hidden;
    }

    .feature-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 15px 40px rgba(115, 45, 27, 0.1);
      border-color: rgba(115, 45, 27, 0.15);
    }

    /* Highlight middle card */
    .feature-card.highlight-card {
      background: var(--md-sys-color-primary);
      color: #FFF;
      transform: scale(1.05);
      box-shadow: 0 20px 40px rgba(44, 24, 16, 0.2);
    }
    
    .feature-card.highlight-card:hover {
      transform: scale(1.08) translateY(-5px);
    }

    .feature-card.highlight-card .icon-box {
      background: rgba(255,255,255,0.2);
      color: #FFF;
    }

    .feature-card.highlight-card h3,
    .feature-card.highlight-card p {
      color: #FFF;
    }

    .icon-box {
      width: 60px;
      height: 60px;
      min-width: 60px;
      background: #FFF8F0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--md-sys-color-primary);
      transition: all 0.3s;
    }

    .feature-card:hover .icon-box {
      background: var(--md-sys-color-secondary);
      color: #FFF;
    }
    
    /* Exception for highlight card hover */
    .feature-card.highlight-card:hover .icon-box {
      background: #FFF;
      color: var(--md-sys-color-primary);
    }

    .feature-card span {
      font-size: 2rem;
      font-variation-settings: 'FILL' 1;
    }

    .card-text h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
      color: var(--md-sys-color-primary);
    }

    .card-text p {
      margin: 0;
      font-size: 0.95rem;
      color: #666;
      line-height: 1.5;
    }

    @media (max-width: 960px) {
      .grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .headline { font-size: 2.5rem; text-align: center; }
      .eyebrow { text-align: center; }
      .text-content { text-align: center; }
      .quote-box { margin-left: 0; }
      
      .cards-wrapper {
        gap: 1.5rem;
      }

      .feature-card.highlight-card {
        transform: scale(1);
      }
      .feature-card.highlight-card:hover {
        transform: translateY(-5px);
      }
    }
  `]
})
export class EssenceComponent { }
