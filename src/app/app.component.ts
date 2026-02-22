import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { EssenceComponent } from './components/essence/essence.component';
import { FooterComponent } from './components/footer/footer.component';
import { GalleryMarqueeComponent } from './components/gallery-marquee/gallery-marquee.component';
import { GalleryMarqueeHorizontalComponent } from './components/gallery-marquee-horizontal/gallery-marquee-horizontal.component';
import { GalleryMarqueeServicesComponent } from './components/gallery-marquee-services/gallery-marquee-services.component';
import { LocationComponent } from './components/location/location.component';
import { SocialProofComponent } from './components/social-proof/social-proof.component';
import { ProcessTimelineComponent } from './components/process-timeline/process-timeline.component';
import { EventTypesComponent } from './components/event-types/event-types.component';
import { InstagramFeedComponent } from './components/instagram-feed/instagram-feed.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    EssenceComponent,
    GalleryMarqueeComponent,
    GalleryMarqueeHorizontalComponent,
    GalleryMarqueeServicesComponent,
    LocationComponent,
    SocialProofComponent,
    EventTypesComponent,
    ProcessTimelineComponent,
    EventTypesComponent,
    InstagramFeedComponent,
    FooterComponent
  ],
  template: `
    <app-header></app-header>
    <main>
      <app-hero></app-hero>
      <app-essence></app-essence>
      <app-gallery-marquee-horizontal></app-gallery-marquee-horizontal>
      <app-process-timeline></app-process-timeline>
      <app-gallery-marquee-services></app-gallery-marquee-services>
      <app-location></app-location>
      <app-gallery-marquee></app-gallery-marquee>
      <app-social-proof></app-social-proof> 
      <app-event-types></app-event-types>
      <app-instagram-feed></app-instagram-feed>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
  `],
})
export class AppComponent {
  title = 'buffet-romao-gourmet';
}
