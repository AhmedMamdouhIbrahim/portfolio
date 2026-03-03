import { Component } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-experince',
  imports: [],
  templateUrl: './experince.html',
  styleUrl: './experince.css',
})
export class Experince {
  constructor(public translate: TranslationService) {}
}
