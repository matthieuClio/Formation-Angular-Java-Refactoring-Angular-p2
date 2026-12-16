// Angular
import { Component, input } from '@angular/core';

// Models
import { HeaderDetails } from 'src/app/models/header-details.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './headerComponent.component.html',
  styleUrl: './headerComponent.component.scss'
})
export class HeaderComponent {
  public details = input.required<HeaderDetails>();
}

