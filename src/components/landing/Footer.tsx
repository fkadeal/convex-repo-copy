import React from 'react';
import Logo from '@/components/Logo';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo className="h-5 w-auto" variant="light" />
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © 2026 Open.et. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
