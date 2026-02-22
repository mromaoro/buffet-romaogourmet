import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-types',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="event-types">
      <div class="container">
        <!-- Corporativo -->
        <div class="event-card">
          <div class="icon-box">
            <span class="material-symbols-outlined">work</span>
          </div>
          <h3>Corporativo</h3>
          <p>
            Coffee breaks, almoços executivos e confraternizações. 
            Atendimento ágil para empresas de todos os portes.
          </p>
          <ul class="features">
            <li>• Nota Fiscal e Faturamento</li>
            <li>• Pontualidade Britânica</li>
            <li>• Cardápios Temáticos</li>
          </ul>
        </div>

        <!-- Casamentos (Bigger) -->
        <div class="event-card highlight">
          <div class="icon-box">
             <span class="material-symbols-outlined">diamond</span>
          </div>
          <h3>Casamentos</h3>
          <p>
            Do mini wedding intimista à grande celebração. 
            Personalizamos cada detalhe para refletir a história do casal.
          </p>
           <ul class="features">
            <li>• Degustação Completa</li>
            <li>• Ilha Gastronômica</li>
            <li>• Serviço Empratado ou Franco-Americano</li>
          </ul>
        </div>

        <!-- Social -->
        <div class="event-card">
          <div class="icon-box">
            <span class="material-symbols-outlined">cake</span>
          </div>
          <h3>Festas Sociais</h3>
          <p>
            Aniversários, Bodas e Formaturas. 
            Traga sua família para celebrar com a nossa.
          </p>
           <ul class="features">
            <li>• Flexibilidade de Cardápio</li>
            <li>• Equipe de Apoio Completa</li>
            <li>• Preço Justo</li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .event-types {
      padding: 6rem 0;
      background-color: var(--md-sys-color-background);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      align-items: center;
    }

    .event-card {
      background: #FFFFFF;
      padding: 3rem 2rem;
      border-radius: 1.5rem;
      text-align: center;
      border: 1px solid rgba(122, 122, 101, 0.1);
      transition: all 0.3s ease;
    }

    .event-card:hover {
      box-shadow: 0 10px 30px rgba(115, 45, 27, 0.1);
      transform: translateY(-5px);
    }

    .highlight {
      transform: scale(1.05);
      border: 2px solid var(--md-sys-color-secondary);
      box-shadow: 0 10px 30px rgba(122, 122, 101, 0.15);
      z-index: 1;
    }
    
    .highlight:hover {
       transform: scale(1.08); /* Highlight card scales more */
    }

    .icon-box {
      width: 70px;
      height: 70px;
      margin: 0 auto 1.5rem;
      color: var(--md-sys-color-secondary);
    }
    
    .icon-box span { font-size: 60px; }

    h3 {
      font-size: 1.75rem;
      color: var(--md-sys-color-primary);
      margin-bottom: 1rem;
    }

    p {
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .features {
      list-style: none;
      padding: 0;
      text-align: left;
      margin: 0 auto;
      display: inline-block;
    }

    .features li {
      color: #5A4A42;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }

    @media (max-width: 900px) {
      .highlight { transform: scale(1); }
      .highlight:hover { transform: translateY(-5px); }
    }
  `]
})
export class EventTypesComponent { }
