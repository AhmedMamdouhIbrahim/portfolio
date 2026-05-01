import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-experince',
  imports: [CommonModule],
  templateUrl: './experince.html',
  styleUrl: './experince.css',
})
export class Experince {
  constructor(public translate: TranslationService) {}

  get responsibilities(): string[] {
    const exp = this.translate.get('experience');
    return [exp.resp1, exp.resp2, exp.resp3, exp.resp4];
  }

  get routeResponsibilities(): string[] {
    const exp = this.translate.get('experience');
    return [exp.routeResp1, exp.routeResp2, exp.routeResp3, exp.routeResp4];
  }
}
