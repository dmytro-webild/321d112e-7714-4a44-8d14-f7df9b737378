"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmall"
        background="noiseDiagonalGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Opportunities",
          id: "#features",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Funngro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "sparkles-gradient",
      }}
      title="Earn, Learn & Grow with Funngro"
      description="Discover exciting gigs, internships, and earning opportunities for teens."
      tag="India's #1 Student Earning Platform"
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Explore Opportunities",
          href: "#features",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952380.jpg",
          imageAlt: "Students collaborating",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952343.jpg",
          imageAlt: "Students working",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-digital-communications-background-with-flowing-particles_1048-12677.jpg",
          imageAlt: "Students learning",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-doing-team-work-project_23-2149361568.jpg",
          imageAlt: "Students collaborating",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/teamwork-designers_1098-13045.jpg",
          imageAlt: "Students working",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1M+",
          description: "Happy Students",
        },
        {
          id: "m2",
          value: "500+",
          description: "Top Companies",
        },
        {
          id: "m3",
          value: "10K+",
          description: "Gigs Completed",
        },
      ]}
      title="Funngro by Numbers"
      description="Making professional impact at scale."
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="What is Funngro?"
      description={[
        "Funngro is India's leading platform connecting talented teenagers with real-world professional opportunities. We help you bridge the gap between education and industry.",
        "Our mission is to empower the youth to gain work experience early, earn while they learn, and build a career before graduation.",
        "We offer safe, monitored opportunities for students to explore their interests, learn new skills, and monetize their talents.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Personalized",
          title: "AI Recommendations",
          subtitle: "Built for you",
          description: "Our AI tailors opportunities based on your skills and interests.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-drawing-heart-chalkboard_23-2147659024.jpg",
        },
        {
          tag: "Career",
          title: "Real-World Experience",
          subtitle: "Build your resume",
          description: "Work on actual projects with top industry brands.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-online-psychologist-concept_23-2149407907.jpg",
        },
        {
          tag: "Safety",
          title: "100% Safe & Secure",
          subtitle: "Monitored gigs",
          description: "Every opportunity is vetted for security and relevance.",
          imageSrc: "http://img.b2bpic.net/free-photo/job-search-computer-application-website-page-laptop-screen_169016-38813.jpg",
        },
      ]}
      title="Why Choose Funngro"
      description="Designed specifically for the ambitious teenager."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Tata",
        "Reliance",
        "HDFC",
        "Zomato",
      ]}
      title="Trusted by Leading Brands"
      description="Companies that empower the next generation."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rahul Verma",
          role: "Student, Mumbai",
          testimonial: "Funngro helped me secure my first freelance project at 16!",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-business-coach-posing-training-room_74855-3026.jpg",
        },
        {
          id: "2",
          name: "Ananya Reddy",
          role: "Intern, Hyderabad",
          testimonial: "The internship I found through Funngro was a game-changer.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-business-embrace-confidence-posing-beauty-black-african-american-isolated-gray-background_640221-39.jpg",
        },
        {
          id: "3",
          name: "Siddharth Kumar",
          role: "Student, Bangalore",
          testimonial: "I love how easy it is to manage my gigs on the platform.",
          imageSrc: "http://img.b2bpic.net/free-photo/blond-girl-show-teeth-warn-can-stand-herself-bite-fool-around-grimacing-funny-wearing-purple-hoodie_1258-253873.jpg",
        },
        {
          id: "4",
          name: "Priya Sharma",
          role: "Student, Delhi",
          testimonial: "Funngro made my dream of early work experience a reality.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-library-couch_273609-12733.jpg",
        },
        {
          id: "5",
          name: "Arjun Mehta",
          role: "Student, Pune",
          testimonial: "Learning real-world skills while still in school was incredible.",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-male-wearing-suit-tie-standing-classroom_181624-14287.jpg",
        },
      ]}
      title="Success Stories"
      description="Hear what our students have to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Who can join Funngro?",
          content: "Any teenager between the ages of 13 and 19 can join and start exploring opportunities.",
        },
        {
          id: "q2",
          title: "Is it safe?",
          content: "Yes, we prioritize security and vet all companies to ensure a safe environment.",
        },
        {
          id: "q3",
          title: "Can I earn money?",
          content: "Absolutely, many of our internships and gigs offer compensation.",
        },
      ]}
      title="Common Questions"
      description="Get clarity on how Funngro works."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Join Funngro"
      title="Ready to Start Your Journey?"
      description="Sign up today and get your first gig."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Opportunities",
              href: "#features",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Funngro"
      copyrightText="© 2025 Funngro Inc."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
