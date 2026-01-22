import React from 'react';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react"; // Import Clerk components

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Logo className="h-6 w-auto" variant="light" />
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Why Open.et
          </a>
          <a href="#solution" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Solution
          </a>
          <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <a href="#for-who" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Who It's For
          </a>
        </div>
        
        {/* Replaced "Get Early Access" with Clerk authentication buttons */}
        <div className="flex items-center space-x-2">
          <SignedOut>
            <SignInButton mode="modal">
                <Button variant="ghost" size="sm">
                    Sign In
                </Button>
            </SignInButton>
            <SignUpButton mode="modal">
                <Button variant="hero" size="sm">
                    Sign Up
                </Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
