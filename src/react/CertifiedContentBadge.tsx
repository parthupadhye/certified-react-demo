import React, { useState, useEffect, useRef } from 'react';
import { fetchData, VerificationState } from '../core';

interface CertifiedContentBadgeProps {
  genContentId: string;
  userSecret?: string;
  proxyUrl?: string;
}

const CertifiedContentBadge: React.FC<CertifiedContentBadgeProps> = ({
  genContentId,
  userSecret,
  proxyUrl,
}) => {
  const [verificationState, setVerificationState] = useState<VerificationState>(
    VerificationState.LOADING
  );
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const secret =
      userSecret || parentRef.current?.parentElement?.getAttribute('data-cc-secret') || undefined;

    const verifyContent = async () => {
      setVerificationState(VerificationState.LOADING);
      const state = await fetchData(genContentId, secret, proxyUrl);
      setVerificationState(state);
    };

    verifyContent();
  }, [genContentId, userSecret, proxyUrl]);

  const renderBadge = () => {
    switch (verificationState) {
      case VerificationState.CERTIFIED:
        return <div style={{ color: 'green' }}>✓ Certified Content</div>;
      case VerificationState.UNCERTIFIED:
        return <div style={{ color: 'red' }}>! Uncertified Content</div>;
      case VerificationState.ERROR:
        return <div style={{ color: 'orange' }}>? Verification Error</div>;
      case VerificationState.LOADING:
      default:
        return <div>... Loading</div>;
    }
  };

  return <div ref={parentRef}>{renderBadge()}</div>;
};

export default CertifiedContentBadge;
