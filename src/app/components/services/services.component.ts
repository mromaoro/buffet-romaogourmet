import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="services">
      <div class="container">
        <div class="header-center">
          <h3 class="overline">O que fazemos</h3>
          <h2 class="headline">Nossa Arte de Servir</h2>
          <p class="intro">
            Atuamos em toda a região de Guarulhos e São Paulo, transformando eventos em memórias afetivas através da gastronomia.
          </p>
        </div>

        <div class="grid">
          <div class="card">
            <div class="icon-box">
              <span class="material-symbols-outlined">restaurant_menu</span>
            </div>
            <h3>Buffet Completo</h3>
            <p>Não é apenas comida, é uma experiência. Cardápios personalizados que refletem a sua história, preparados com ingredientes frescos.</p>
          </div>

          <div class="card">
            <div class="icon-box">
              <span class="material-symbols-outlined">groups</span>
            </div>
            <h3>Eventos Corporativos</h3>
            <p>Transformamos reuniões em momentos de conexão. Coffee breaks e almoços empresariais com sabor de "feito em casa".</p>
          </div>

          <div class="card">
            <div class="icon-box">
              <span class="material-symbols-outlined">celebration</span>
            </div>
            <h3>Celebrações em Casa</h3>
            <p>A sofisticação do Romão Gourmet no conforto do seu lar. Levamos toda a nossa estrutura e nossa equipe até você.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services {
      padding: 6rem 0;
      background-color: transparent; /* Flowing from previous section */
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .header-center {
      text-align: center;
      margin-bottom: 4rem;
    }

    .overline {
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--md-sys-color-secondary);
      margin-bottom: 1rem;
    }

    .headline {
      font-size: 3rem;
      color: var(--md-sys-color-primary);
      margin-bottom: 1.5rem;
    }

    .intro {
      font-size: 1.2rem;
      color: #666;
      max-width: 700px;
      margin: 0 auto;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .card {
      background: #FFFFFF;
      padding: 2.5rem;
      border-radius: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;
      box-shadow: 0 4px 20px rgba(115, 45, 27, 0.05);
      border: 1px solid rgba(115, 45, 27, 0.05);
    }

    .card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 40px rgba(115, 45, 27, 0.12);
    }

    .icon-box {
      width: 80px;
      height: 80px;
      background-color: var(--md-sys-color-background);
      border-radius: 50%;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--md-sys-color-secondary);
    }

    .icon-box span {
      font-size: 40px;
    }

    .card h3 {
      font-size: 1.5rem;
      color: var(--md-sys-color-primary);
      margin-bottom: 1rem;
    }

    .card p {
      color: #666;
      line-height: 1.6;
    }
  `]
})
export class ServicesComponent { }
