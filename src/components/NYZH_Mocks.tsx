import React from 'react';

// Mocks to replace NYZH-specific layout structures and context
export const Header: React.FC = () => null;
export const Footer: React.FC = () => null;
export const CallToAction: React.FC = () => null;

export const Helmet: React.FC<any> = ({ children }) => <>{children}</>;

interface CmsTextProps {
  contentKey?: string;
  fallback: React.ReactNode | string;
  multiline?: boolean;
}

export const CmsText: React.FC<CmsTextProps> = ({ fallback }) => {
  return <>{fallback}</>;
};

export const useLanguage = () => {
  return {
    dictionary: {} as Record<string, string>,
  };
};
