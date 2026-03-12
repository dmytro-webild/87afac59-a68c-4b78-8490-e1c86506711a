"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Crown, CreditCard, Discord, Download, Github, HelpCircle, Mail, MessageSquare, Palette, Rocket, Shield, Sparkles, Star, Twitter, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLarge"
      background="noiseDiagonalGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Galaxy Script"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Features", id: "features" },
            { name: "Scripts", id: "products" },
            { name: "Pricing", id: "pricing" },
            { name: "Support", id: "faq" }
          ]}
          button={{
            text: "Browse Scripts",            href: "#products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Boost Your FiveM Server with Galaxy Script"
          description="Custom scripts, optimized performance, endless creativity. Discover premium, secure, and fully customizable solutions for your gaming server."
          tag="Premium Scripts"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "noiseDiagonalGradient" }}
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-vector/dashboard-user-panel-template_23-2148367678.jpg",              imageAlt: "FiveM server dashboard interface modern"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/person-working-html-computer_23-2150038858.jpg",              imageAlt: "premium code programming script development"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/woman-secretary-office-pushes-trolley-filled-with-paperwork_482257-130645.jpg",              imageAlt: "server management tools dashboard interface"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-colored-ui-kit-collection_23-2149206032.jpg",              imageAlt: "gaming gameplay enhanced features showcase"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/engineer-server-hub-works-with-artificial-intelligence-computerized-model_482257-122246.jpg",              imageAlt: "cybersecurity protection shield lock"
            }
          ]}
          buttons={[
            { text: "Browse Scripts", href: "#products" },
            { text: "Learn More", href: "#features" }
          ]}
          mediaAnimation="slide-up"
          buttonAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySix
          title="Why Choose Galaxy Script"
          description="Industry-leading features that set us apart from the competition"
          tag="Features"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              title: "Fast & Optimized Scripts",              description: "Lightning-fast performance with minimal server load. Engineered for smooth gameplay.",              imageSrc: "http://img.b2bpic.net/free-vector/6g-superfast-telecom-network-background-with-speed-meter_1017-59534.jpg",              imageAlt: "fast speed performance optimization boost",              buttonIcon: Rocket,
              buttonHref: "#products"
            },
            {
              title: "Secure Coding Practices",              description: "Military-grade security protocols protect your server and player data.",              imageSrc: "http://img.b2bpic.net/free-photo/soldier-discussing-phone-call-modern-control-room_482257-115542.jpg",              imageAlt: "security protection shield lock padlock",              buttonIcon: Shield,
              buttonHref: "#products"
            },
            {
              title: "Fully Customizable",              description: "Tailor every aspect of our scripts to match your server's unique needs.",              imageSrc: "http://img.b2bpic.net/free-vector/user-panel-business-dashboard_23-2148360325.jpg",              imageAlt: "customization personalization options interface",              buttonIcon: Palette,
              buttonHref: "#products"
            },
            {
              title: "Instant Download Access",              description: "Get immediate access to your purchased scripts with one-click downloads.",              imageSrc: "http://img.b2bpic.net/free-photo/young-female-courier-delivering-package-man_23-2147862231.jpg",              imageAlt: "instant download quick access button",              buttonIcon: Download,
              buttonHref: "#products"
            }
          ]}
          buttons={[{ text: "View All Features", href: "#products" }]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Top-Selling Scripts"
          description="Browse our most popular and trusted FiveM scripts trusted by thousands of servers"
          tag="Best Sellers"
          tagIcon={Star}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",              brand: "Galaxy Script",              name: "Advanced Admin Panel Pro",              price: "$49.99",              rating: 5,
              reviewCount: "2.3k",              imageSrc: "http://img.b2bpic.net/free-vector/template-dashboard-user-panel_23-2148388243.jpg",              imageAlt: "Advanced Admin Panel interface"
            },
            {
              id: "2",              brand: "Galaxy Script",              name: "Realistic Economy System",              price: "$39.99",              rating: 5,
              reviewCount: "1.8k",              imageSrc: "http://img.b2bpic.net/free-vector/admin-dashboard-panel-template_23-2147904147.jpg",              imageAlt: "Economy system dashboard"
            },
            {
              id: "3",              brand: "Galaxy Script",              name: "Enhanced Job System",              price: "$34.99",              rating: 5,
              reviewCount: "1.6k",              imageSrc: "http://img.b2bpic.net/free-vector/recruitment-concept-web-page-with-illustrations_23-2148640682.jpg",              imageAlt: "Job system features"
            },
            {
              id: "4",              brand: "Galaxy Script",              name: "Custom Vehicle Framework",              price: "$44.99",              rating: 5,
              reviewCount: "1.9k",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-hand-holding-her-phone-using-navigation-syste_1163-2666.jpg",              imageAlt: "Vehicle management system"
            },
            {
              id: "5",              brand: "Galaxy Script",              name: "Housing & Property System",              price: "$54.99",              rating: 5,
              reviewCount: "2.1k",              imageSrc: "http://img.b2bpic.net/free-photo/crop-hands-near-tablet-with-plan_23-2147785623.jpg",              imageAlt: "Housing system interface"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Browse All Scripts", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Simple, Transparent Pricing"
          description="Choose the script bundle that fits your server's needs"
          tag="Pricing"
          tagIcon={CreditCard}
          tagAnimation="slide-up"
          plans={[
            {
              id: "1",              badge: "Popular",              badgeIcon: Sparkles,
              price: "$29.99",              subtitle: "Single Script License",              features: [
                "1 Premium Script",                "Lifetime Updates",                "Email Support",                "Commercial License",                "Customization Guide"
              ]
            },
            {
              id: "2",              badge: "Best Value",              badgeIcon: Crown,
              price: "$149.99",              subtitle: "Bundle of 5 Scripts",              features: [
                "5 Premium Scripts",                "Lifetime Updates",                "Priority Support",                "Commercial License",                "Custom Modifications",                "Documentation Package"
              ]
            },
            {
              id: "3",              badge: "Enterprise",              badgeIcon: Zap,
              price: "$399.99",              subtitle: "Complete Ultimate Pack",              features: [
                "10 Premium Scripts",                "Lifetime Updates",                "24/7 Premium Support",                "Commercial License",                "Full Customization",                "Dedicated Developer",                "API Access"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[{ text: "Get Started", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="Trusted by Server Owners Worldwide"
          description="Join thousands of FiveM servers running Galaxy Script successfully"
          tag="Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          showRating={true}
          testimonials={[
            {
              id: "1",              name: "Marcus Johnson",              handle: "@ServerOwner_Pro",              testimonial: "Galaxy Script transformed our server! The admin panel is intuitive, the economy system is balanced, and customer support is exceptional. Highly recommended!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-business-man_23-2148479523.jpg",              imageAlt: "professional male portrait avatar photo"
            },
            {
              id: "2",              name: "Lisa Chen",              handle: "@RP_Developer",              testimonial: "The customization options are incredible. We were able to tailor every script to match our server's unique roleplay experience. Best investment we've made.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",              imageAlt: "professional female portrait avatar photo"
            },
            {
              id: "3",              name: "David Martinez",              handle: "@GamingCommunity",              testimonial: "Performance optimization is real! Our server runs smoother than ever. The scripts are optimized for large player counts without any lag.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/man-sitting-using-his-phone-outside_23-2148283865.jpg",              imageAlt: "professional male portrait avatar photo"
            },
            {
              id: "4",              name: "Sarah Williams",              handle: "@ServerAdmin_Elite",              testimonial: "Security is top-notch. I feel confident running these scripts on my server knowing they're built with best practices and regularly updated.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-businesswoman_23-2148137687.jpg",              imageAlt: "professional female admin portrait avatar"
            },
            {
              id: "5",              name: "James Rodriguez",              handle: "@FiveM_Enthusiast",              testimonial: "The documentation and support are outstanding. Had questions? They answered within hours. Professional team, professional scripts.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-father-his-backyard_23-2149489567.jpg",              imageAlt: "professional male developer portrait avatar"
            },
            {
              id: "6",              name: "Emma Thompson",              handle: "@CommunityManager",              testimonial: "Our players love the enhanced gameplay features. Player retention increased significantly after implementing Galaxy Scripts.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-work_23-2149622870.jpg",              imageAlt: "professional female manager portrait avatar"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Join Our Community", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about our scripts and services"
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "Are the scripts compatible with my FiveM server?",              content: "Yes! Our scripts are compatible with all modern FiveM servers. We support the latest FiveM builds and regularly update our scripts to maintain compatibility. If you encounter any issues, our support team is here to help."
            },
            {
              id: "2",              title: "Can I customize the scripts?",              content: "Absolutely! All our scripts are fully customizable. Each purchase includes comprehensive documentation and our team can assist with modifications. Custom modifications are available for Enterprise plan members."
            },
            {
              id: "3",              title: "What is your refund policy?",              content: "We offer a 14-day money-back guarantee if you're not satisfied. Simply contact our support team with your request. No questions asked refunds are available within 14 days of purchase."
            },
            {
              id: "4",              title: "Do you provide installation support?",              content: "Yes! All plans include email support for installation. Premium and Enterprise plans include priority support with faster response times. We have detailed guides and video tutorials available."
            },
            {
              id: "5",              title: "Are updates included with my purchase?",              content: "Yes! All purchases include lifetime updates at no additional cost. We regularly update our scripts with new features, performance improvements, and security patches."
            },
            {
              id: "6",              title: "Can I use scripts on multiple servers?",              content: "Our licenses include commercial use rights. However, each license is per-server. For multiple servers, please purchase additional licenses or consider our Bundle packages for better value."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/delighted-data-center-team-leader-pleased-by-improved-system-efficiency-metrics_482257-123323.jpg"
          imageAlt="customer support help desk assistance"
          mediaPosition="left"
          faqsAnimation="slide-up"
          mediaAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[{ text: "Contact Support", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          title="Stay Updated with Galaxy Script"
          description="Subscribe to our newsletter for exclusive script releases, updates, tips, and special offers for the FiveM community."
          tagIcon={Mail}
          tagAnimation="slide-up"
          background={{ variant: "rotated-rays-animated-grid" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Galaxy Script"
          copyrightText="© 2025 Galaxy Script. All rights reserved."
          socialLinks={[
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" },
            { icon: Discord, href: "https://discord.com", ariaLabel: "Discord" },
            { icon: Github, href: "https://github.com", ariaLabel: "GitHub" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}