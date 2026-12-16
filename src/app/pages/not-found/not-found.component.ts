// Angular
import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {

  // Properties
  // public errorMessageUser = history.state.errorMessageUser ?? 'No corresponding page found';
  // public errorMessage = history.state.errorMessage ?? 'No corresponding page found';

  public buttonText = "Return";
}
