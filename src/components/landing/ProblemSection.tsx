import React from 'react';
import { Unplug, Clock, AlertCircle, Eye } from 'lucide-react';

const problems = [
  {
    icon: Unplug,
    title: 'Fragmented tools',
    description: 'Jumping between platforms wastes time and creates gaps in your workflow.',
  },
  {
    icon: Clock,
    title: 'Manual posting',
    description: 'Copying content across accounts is tedious and prone to errors.',
  },
  {
    icon: AlertCircle,
    title: 'Inconsistent messaging',
    description: 'Different versions across platforms dilute your brand identity.',
  },
  {
    icon: Eye,
    title: 'No visibility',
    description: 'Scattered data makes it impossible to understand performance.',
  },
];

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-24 lg:py-32 border-t border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-accent mb-4 uppercase tracking-wider">The Problem</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 gradient-text">
            Managing multiple platforms is operational chaos
          </h2>
          <p className="text-lg text-muted-foreground">
            Growing businesses face the same friction: too many tools, too much manual work, and no single source of truth.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={problem.title}
              className="group p-6 rounded-xl gradient-border card-shadow hover:scale-[1.02] transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <problem.icon className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
