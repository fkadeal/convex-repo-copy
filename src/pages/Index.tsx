import React from 'react';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import ProblemSection from '@/components/landing/ProblemSection';
import SolutionSection from '@/components/landing/SolutionSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import BenefitsSection from '@/components/landing/BenefitsSection';
import AudienceSection from '@/components/landing/AudienceSection';
import VisionSection from '@/components/landing/VisionSection';
import CTASection from '@/components/landing/CTASection';
import Footer from '@/components/landing/Footer';
import CreatePostForm from '@/components/CreatePostForm';
import PostList from '@/components/PostList';
import SocialAccountConnection from '@/components/SocialAccountConnection';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />

        <section className="container mx-auto py-8">
          <SocialAccountConnection />
        </section>

        <section className="container mx-auto py-8">
          <CreatePostForm />
        </section>

        <section className="container mx-auto py-8">
          <h2 className="text-3xl font-bold mb-4">Your Posts</h2>
          <PostList />
        </section>

        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <BenefitsSection />
        <AudienceSection />
        <VisionSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
