import { OnInit, ElementRef } from '@angular/core';
import { VerificationState } from '../core';
export declare class CertifiedContentBadge implements OnInit {
    private el;
    genContentId: string;
    userSecret?: string;
    proxyUrl?: string;
    verificationState: import("@angular/core").WritableSignal<VerificationState>;
    constructor(el: ElementRef);
    ngOnInit(): void;
    verifyContent(secret?: string): Promise<void>;
    renderBadge(): "✓ Certified Content" | "! Uncertified Content" | "? Verification Error" | "... Loading";
}
