import { Component, Input } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-danger-message',
  imports: [NgbAlert],
  templateUrl: './danger-message.html',
  styleUrl: './danger-message.css',
})
export class DangerMessage {
  @Input('msg') msg: string = '';
}
