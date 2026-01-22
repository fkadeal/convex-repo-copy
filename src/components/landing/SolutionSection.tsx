import React from 'react';
import { Layers, Link, Send, Shield } from 'lucide-react';

const solutions = [
  {
    icon: Layers,
    title: 'One place for content',
    description: 'Manage all your posts, drafts, and assets in a unified workspace.',
  },
  {
    icon: Link,
    title: 'Connect all platforms',
    description: 'Facebook, Instagram, X, LinkedIn—link them once, manage forever.',
  },
  {
    icon: Send,
    title: 'Publish everywhere',
    description: 'Create once, distribute to all connected pages with a single action.',
  },
  {
    icon: Shield,
    title: 'Stay consistent',
    description: 'Maintain brand voice and messaging across every channel.',
  },
];

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">The Solution</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
              Unified content operations, finally
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Open.et consolidates your content workflow. Connect your social platforms, create content once, and publish across all channels with complete control and visibility.
            </p>
            
            <div className="space-y-6">
              {solutions.map((solution) => (
                <div key={solution.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <solution.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">{solution.title}</h3>
                    <p className="text-sm text-muted-foreground">{solution.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right: Visual */}
          <div className="relative">
            <div className="aspect-square rounded-2xl gradient-border card-shadow p-8 flex items-center justify-center">
              {/* Simplified dashboard representation */}
              <div className="w-full space-y-4">
                <div className="h-8 bg-secondary rounded-lg w-3/4" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-accent/20" />
                  </div>
                  <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-accent/20" />
                  </div>
                  <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-accent/20" />
                  </div>
                </div>
                <div className="h-24 bg-secondary rounded-lg" />
                <div className="flex gap-3">
                  <div className="h-10 bg-accent/30 rounded-lg flex-1" />
                  <div className="h-10 bg-secondary rounded-lg w-24" />
                </div>
              </div>
            </div>
            
            {/* Floating accent element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
