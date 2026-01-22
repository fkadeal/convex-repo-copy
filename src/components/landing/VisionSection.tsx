import React from 'react';

const VisionSection: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 lg:p-12 rounded-2xl gradient-border card-shadow relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">Platform Vision</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-6 gradient-text">
                More than social publishing
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                Open.et is designed as a foundation for business operations. Social publishing is just the beginning. We're building toward marketing automation, CRM, commerce, and operational tooling—all from a single, integrated platform.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
                  Social Publishing
                </div>
                <div className="px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm">
                  Marketing Automation
                </div>
                <div className="px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm">
                  CRM
                </div>
                <div className="px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm">
                  Commerce
                </div>
                <div className="px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm">
                  ERP
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
