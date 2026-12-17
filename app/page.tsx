import { Hero } from "@/components/Hero/Hero";
import { About } from "@/components/About/About";
import { AboutDetails } from "@/components/AboutDetails/AboutDetails";
import { Services } from "@/components/Services/Services";
import { Platforms } from "@/components/Platforms/Platforms";
import { TechStack } from "@/components/TechStack/TechStack";
import { SelectedWorkScroll } from "@/components/ui/selected-work-scroll";
import Timeline from "@/components/ui/timeline";
import { FooterReveal } from "@/components/FooterReveal/FooterReveal";

const SELECTED_PROJECTS = [
  {
    title: "CMS / Portal",
    year: "2025",
    role: "Next.js • React.js • Node.js • MongoDB",
    description:
      "A live CMS portal I am building end to end, covering both front-end and back-end development with Next.js, React.js, Node.js and MongoDB.",
    image: "/still-life-graphic-design-office.jpg",
  },
  {
    title: "CRM & Lead / Automation",
    year: "2024",
    role: "Zapier • Webhooks • Salesforce • HubSpot • LeadSquared • Sell.Do",
    description:
      "Lead-capture automation at Insomniacs: integrated CRMs and lead platforms via APIs and webhooks, connected Facebook Lead Ads to CRMs with Zapier for real-time syncing, and handled UTM tracking and CRM error debugging.",
    image: "/crm.jpg",
  },
  {
    title: "Chatbots, Messaging / & Payments",
    year: "2024",
    role: "WhatsApp Chatbot • Genie • AiSensy • Send OTP • Razorpay",
    description:
      "Integrated AI chatbots (Genie, AiSensy), WhatsApp template and OTP messaging, and the Razorpay payment gateway into client web applications.",
    image: "/payment-chatbot.jpg",
  },
];

export default function Home() {
  return (
    <FooterReveal>
      <main>
        <Hero />
        <About />
        <AboutDetails />
        <Services />
        <Platforms />
        <TechStack />
        <SelectedWorkScroll
          projects={SELECTED_PROJECTS}
          heading="Selected / work"
          kicker=""
          ctaLabel=""
          backgroundColor="#141414"
          inkColor="#ffffff"
          accentColor="#d95d39"
        />
        <Timeline
          title="Where I've built things."
          periodLabel="2023 — PRESENT"
          backgroundColor="#ffffff"
          textColor="#080808"
          mutedTextColor="#555553"
          activeColor="#d95d39"
          imageUrl="/still-life-graphic-design-office.jpg"
          imageAlt="Khushi Moradiya workspace"
          duration={1.4}
        />
      </main>
    </FooterReveal>
  );
}
