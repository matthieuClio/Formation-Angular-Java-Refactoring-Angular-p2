// Angular
import { Component, input } from '@angular/core';

// Models
import { HeaderDetails } from 'src/app/models/header-details.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  public details = input.required<HeaderDetails>();
}

