import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
            Ready to streamline your operations?
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Join the early access program and help shape the platform. Start with social publishing, grow with us into full operational tooling.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button variant="accent" size="xl">
              Get Early Access
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              Talk to Us
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            No credit card required. Free during early access.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
