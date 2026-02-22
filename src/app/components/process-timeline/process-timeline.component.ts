import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process-timeline',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="process">
      <div class="container">
        <div class="header-center">
          <span class="eyebrow">Como Trabalhamos</span>
          <h2 class="headline">Do primeiro "Oi" até o "Sim"</h2>
          <p class="intro">
            Cuidamos de cada detalhe para que você seja um convidado na sua própria festa.
          </p>
        </div>

        <div class="timeline-wrapper">
          <!-- Step 1 -->
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="icon-box">
              <span class="material-symbols-outlined">mail</span>
            </div>
            <div class="step-content">
              <h4 class="title">Contato Inicial</h4>
              <p class="desc">Você nos conta o seu sonho, o estilo do evento e o que não pode faltar.</p>
            </div>
          </div>

          <!-- Connector -->
          <div class="connector-line"></div>

          <!-- Step 2 -->
          <div class="step-card highlight">
            <div class="step-number">02</div>
            <div class="icon-box home-icon">
              <span class="material-symbols-outlined">cottage</span>
            </div>
            <div class="step-content">
              <h4 class="title">Degustação em Casa</h4>
              <p class="desc">Levamos a experiência Romão Gourmet até você. Provamos o menu no conforto do seu lar.</p>
            </div>
          </div>

          <div class="connector-line"></div>

          <!-- Step 3 -->
          <div class="step-card">
             <div class="step-number">03</div>
            <div class="icon-box">
              <span class="material-symbols-outlined">edit_document</span>
            </div>
            <div class="step-content">
              <h4 class="title">Personalização</h4>
              <p class="desc">Ajustamos cada detalhe do cardápio e do serviço. Contrato transparente e seguro.</p>
            </div>
          </div>

          <div class="connector-line"></div>

          <!-- Step 4 -->
          <div class="step-card">
             <div class="step-number">04</div>
            <div class="icon-box">
              <span class="material-symbols-outlined">architecture</span>
            </div>
            <div class="step-content">
              <h4 class="title">Visita Técnica</h4>
              <p class="desc">Alinhamos a logística e o layout no local do evento para garantir fluxo perfeito.</p>
            </div>
          </div>

          <div class="connector-line"></div>

          <!-- Step 5 -->
          <div class="step-card">
             <div class="step-number">05</div>
            <div class="icon-box">
              <span class="material-symbols-outlined">celebration</span>
            </div>
            <div class="step-content">
              <h4 class="title">O Grande Dia</h4>
              <p class="desc">Nossa equipe cuida de tudo. Você celebra, brinda e aproveita cada segundo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .process {
      padding: 8rem 0;
      background-color: var(--md-sys-color-surface, #F9F9F9);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .header-center {
      text-align: center;
      margin-bottom: 5rem;
      max-width: 700px;
      margin-left: auto;
      margin-right: auto;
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
      color: var(--md-sys-color-primary);
      margin-bottom: 1.5rem;
      line-height: 1.2;
      font-family: 'Playfair Display', serif;
    }

    .intro {
      font-size: 1.15rem;
      color: #5A4A42;
      line-height: 1.6;
    }

    .timeline-wrapper {
      display: flex;
      justify-content: space-between;
      position: relative;
      align-items: flex-start;
    }

    /* Horizontal Line through the timeline */
    .timeline-wrapper::before {
      content: '';
      position: absolute;
      top: 40px; /* Aligns with icon center */
      left: 50px;
      right: 50px;
      height: 2px;
      background: #E0E0E0;
      z-index: 1;
    }

    .step-card {
      position: relative;
      z-index: 2;
      background: transparent;
      width: 18%;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding-top: 10px;
      transition: transform 0.3s ease;
    }

    .step-card:hover {
      transform: translateY(-10px);
    }

    .step-number {
      font-size: 4rem;
      font-weight: 900;
      color: rgba(0,0,0,0.03);
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      z-index: -1;
      font-family: 'Jost', sans-serif;
    }

    .icon-box {
      width: 80px;
      height: 80px;
      background-color: #FFF;
      border: 2px solid #E0E0E0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      transition: all 0.3s ease;
      position: relative;
    }
    
    .icon-box span {
      font-size: 32px;
      color: var(--md-sys-color-primary);
      transition: color 0.3s;
    }

    .step-card:hover .icon-box {
      border-color: var(--md-sys-color-secondary);
      box-shadow: 0 0 0 5px rgba(216, 164, 143, 0.2);
    }
    
    .step-card:hover .icon-box span {
      color: var(--md-sys-color-secondary);
    }

    /* Highlight Step (Degustação) */
    .step-card.highlight .icon-box {
      background-color: var(--md-sys-color-secondary);
      border-color: var(--md-sys-color-secondary);
      transform: scale(1.15);
      box-shadow: 0 10px 25px rgba(216, 164, 143, 0.4);
    }

    .step-card.highlight .icon-box span {
      color: #FFF;
    }

    .step-content {
      padding: 0 0.5rem;
    }

    .title {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--md-sys-color-primary);
      margin-bottom: 0.75rem;
      font-family: 'Jost', sans-serif;
    }

    .desc {
      font-size: 0.95rem;
      color: #666;
      line-height: 1.5;
    }

    .connector-line { display: none; } /* Used in mobile only */

    @media (max-width: 900px) {
      .timeline-wrapper {
        flex-direction: column;
        align-items: flex-start;
        padding-left: 2rem;
        gap: 0;
      }

      .timeline-wrapper::before {
        left: 2.25rem; /* Center vertical line with icons */
        right: auto;
        top: 0;
        bottom: 0;
        width: 2px;
        height: auto;
      }

      .step-card {
        width: 100%;
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
        margin-bottom: 3rem;
        padding-top: 0;
      }

      .step-card:hover { transform: none; }

      .icon-box {
        margin-right: 1.5rem;
        margin-bottom: 0;
        flex-shrink: 0;
        width: 60px;
        height: 60px;
      }
      
      .icon-box span { font-size: 24px; }
      
      .timeline-wrapper::before {
        left: 4.1rem; /* Adjust based on new padding/icon size */
      }
      
      /* Re-adjust vertical line to align with icon center */
       .timeline-wrapper { padding-left: 1rem; }
       .timeline-wrapper::before { left: 40px; } /* 1rem (16px) + 30px (half icon) approx */

      .step-content {
        padding-top: 0.5rem;
      }

      .step-number {
        left: 0;
        top: 0;
        transform: none;
        font-size: 3rem;
        opacity: 0.5;
        display: none; /* Hide number on mobile to reduce clutter */
      }
      
      .step-card.highlight .icon-box {
        transform: scale(1); /* Reset scale on mobile */
      }
    }
  `]
})
export class ProcessTimelineComponent { }
