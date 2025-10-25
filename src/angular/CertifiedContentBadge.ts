import { Component, Input, signal, OnInit, ElementRef } from '@angular/core';
import { fetchData, VerificationState } from '../core';

@Component({
  selector: 'certified-content-badge',
  standalone: true,
  template: `
    <div>
      {{ renderBadge() }}
    </div>
  `,
})
export class CertifiedContentBadge implements OnInit {
  @Input() genContentId!: string;
  @Input() userSecret?: string;
  @Input() proxyUrl?: string;

  verificationState = signal<VerificationState>(VerificationState.LOADING);

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const secret =
      this.userSecret ||
      this.el.nativeElement.parentElement?.getAttribute('data-cc-secret') ||
      undefined;

    this.verifyContent(secret);
  }

  async verifyContent(secret?: string) {
    this.verificationState.set(VerificationState.LOADING);
    const state = await fetchData(this.genContentId, secret, this.proxyUrl);
    this.verificationState.set(state);
  }

  renderBadge() {
    switch (this.verificationState()) {
      case VerificationState.CERTIFIED:
        return '✓ Certified Content';
      case VerificationState.UNCERTIFIED:
        return '! Uncertified Content';
      case VerificationState.ERROR:
        return '? Verification Error';
      case VerificationState.LOADING:
      default:
        return '... Loading';
    }
  }
}
