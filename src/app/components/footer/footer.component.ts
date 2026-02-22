import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer>
      <div class="container">
        <div class="grid">
          <div class="col">
            <h4>Romão Gourmet</h4>
            <p>Celebrando a vida com o verdadeiro sabor da comida caseira e a sofisticação que seu evento merece.</p>
          </div>
          
          <div class="col">
            <h4>Contato</h4>
            <p>(11) 99999-9999</p>
            <p>contato@romaogourmet.com.br</p>
          </div>

          <div class="col">
            <h4>Redes Sociais</h4>
            <div class="social-links">
              <a href="#">Instagram</a>
              <a href="#">WhatsApp</a>
            </div>
          </div>
        </div>
        <div class="copyright">
          <p>© 2024 Romão Gourmet. Design com Acolhimento.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background-color: var(--md-sys-color-primary); /* Saddle Brown */
      color: #FFFFFF;
      padding: 5rem 0 2rem;
      margin-top: auto;
      border-top-left-radius: 50px;
      border-top-right-radius: 50px;
      position: relative;
      z-index: 10;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 3rem;
      margin-bottom: 4rem;
    }

    h4 {
      font-family: 'Jost', sans-serif;
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    p, a {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      line-height: 1.6;
      margin-bottom: 0.5rem;
      display: block;
    }

    a:hover {
      color: var(--md-sys-color-secondary);
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .copyright {
      text-align: center;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 2rem;
      font-size: 0.9rem;
      opacity: 0.6;
    }
  `]
})
export class FooterComponent { }
