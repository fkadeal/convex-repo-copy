import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Connect your platforms',
    description: 'Link your Facebook Pages, Instagram, X, LinkedIn, and other social accounts in minutes.',
  },
  {
    number: '02',
    title: 'Create content once',
    description: 'Write your post, add media, and preview how it will appear on each platform.',
  },
  {
    number: '03',
    title: 'Publish automatically',
    description: 'Push your content to multiple pages and platforms with a single action.',
  },
  {
    number: '04',
    title: 'Track and manage',
    description: 'Monitor engagement and manage responses from your unified dashboard.',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">How It Works</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
            Simple workflow, powerful results
          </h2>
          <p className="text-lg text-muted-foreground">
            Four steps from setup to scaled operations.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-border to-transparent z-0" />
              )}
              
              <div className="relative z-10">
                <div className="text-5xl font-display font-bold text-secondary mb-4">
                  {step.number}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
