import React from 'react';
import { Timer, Compass, Target, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Timer,
    title: 'Save time',
    description: 'Stop logging into multiple platforms. Reduce posting time by 80%.',
    stat: '80%',
    statLabel: 'less time posting',
  },
  {
    icon: Compass,
    title: 'Reduce chaos',
    description: 'One dashboard, one workflow, one source of truth for your content.',
    stat: '1',
    statLabel: 'unified workspace',
  },
  {
    icon: Target,
    title: 'Stay consistent',
    description: 'Ensure every post matches your brand voice across all channels.',
    stat: '100%',
    statLabel: 'brand alignment',
  },
  {
    icon: TrendingUp,
    title: 'Scale easily',
    description: 'Add new platforms and pages without adding operational complexity.',
    stat: '∞',
    statLabel: 'scalability',
  },
];

const BenefitsSection: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">Benefits</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
            Built for operational efficiency
          </h2>
          <p className="text-lg text-muted-foreground">
            Less friction. More control. Better results.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((benefit) => (
            <div 
              key={benefit.title}
              className="group p-8 rounded-xl gradient-border card-shadow hover:scale-[1.01] transition-transform duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <benefit.icon className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-display font-bold text-accent">{benefit.stat}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{benefit.statLabel}</div>
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
