import React from 'react';
import { Store, MapPin, Users, Rocket } from 'lucide-react';

const audiences = [
  {
    icon: Store,
    title: 'Retail & e-commerce brands',
    description: 'Manage product announcements, promotions, and brand content across all your social channels.',
  },
  {
    icon: MapPin,
    title: 'Multi-location businesses',
    description: 'Keep messaging consistent across regional pages while maintaining local relevance.',
  },
  {
    icon: Users,
    title: 'Agencies managing clients',
    description: 'Handle multiple client accounts from one workspace with clear separation and control.',
  },
  {
    icon: Rocket,
    title: 'Growing teams',
    description: 'Scale your social presence without scaling your headcount or complexity.',
  },
];

const AudienceSection: React.FC = () => {
  return (
    <section id="for-who" className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">Who It's For</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
            Built for operators who scale
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you manage one brand or many, Open.et adapts to your operational needs.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {audiences.map((audience) => (
            <div 
              key={audience.title}
              className="flex gap-4 p-6 rounded-xl border border-border/50 hover:border-border hover:bg-card/50 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <audience.icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-2">{audience.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{audience.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
