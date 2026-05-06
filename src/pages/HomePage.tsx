import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesAlternatingSplit from '@/components/sections/features/FeaturesAlternatingSplit';
import HeroSplitVerticalMarquee from '@/components/sections/hero/HeroSplitVerticalMarquee';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import ProductMediaCards from '@/components/sections/product/ProductMediaCards';
import TestimonialOverlayCards from '@/components/sections/testimonial/TestimonialOverlayCards';

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
      <HeroSplitVerticalMarquee
      tag="Artisanal Perfection"
      title="Welcome to Alkara"
      description="Crafting premium coffee experiences, one cup at a time. Discover the perfect blend of tradition and modern brewing."
      primaryButton={{
        text: "Browse Menu",
        href: "#menu",
      }}
      secondaryButton={{
        text: "Our Story",
        href: "#about",
      }}
      leftItems={[
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=lsibn1",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=m287mu",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=6oh1cr",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=g0frj6",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=75w7gk",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=kqf8lm",
        },
      ]}
      rightItems={[
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=7npkzi",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=zeaa4l",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=o2j4g2",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=mckprd",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=76amrm",
        },
        {
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=8pee1o",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutTextSplit
      title="Our Passion"
      descriptions={[
        "At Alkara, we believe that coffee is more than just a morning routine; it's a craft that requires patience, skill, and the finest beans. We source our coffee ethically from small-scale farmers who share our commitment to quality and sustainability.",
        "Our roastery process is designed to bring out the unique flavor profile of each origin. Every cup served at Alkara is a testament to our dedication to the art of coffee.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeaturesAlternatingSplit
      tag="Methods"
      title="Precision Brewing"
      description="Explore our expert preparation styles."
      items={[
        {
          title: "Pour Over",
          description: "Clean, crisp flavors highlighting subtle notes.",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=4lg0zw",
        },
        {
          title: "Espresso",
          description: "Rich, concentrated perfection for true lovers.",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=yl0doc",
        },
        {
          title: "Cold Brew",
          description: "Slow-steeped for 24 hours for ultimate smoothness.",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=um0ppk",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductMediaCards
      tag="Signature Picks"
      title="Freshly Crafted"
      description="Hand-picked favorites from our baristas."
      products={[
        {
          name: "Classic Cappuccino",
          price: "$4.50",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=ssmjg1",
        },
        {
          name: "Signature Cold Brew",
          price: "$5.00",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=uowgtw",
        },
        {
          name: "Flat White",
          price: "$4.75",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=kvlx42",
        },
        {
          name: "Specialty Pour Over",
          price: "$6.00",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=zt8oim",
        },
        {
          name: "Fresh Croissant",
          price: "$3.50",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=l1ec35",
        },
        {
          name: "Lemon Zest Cake",
          price: "$4.00",
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=no92b4",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricsSimpleCards
      tag="Our Impact"
      title="By The Numbers"
      description="Growing community and shared passion."
      metrics={[
        {
          value: "12,000+",
          description: "Cups Brewed Monthly",
        },
        {
          value: "15",
          description: "Ethical Sourcing Partners",
        },
        {
          value: "5",
          description: "Years of Excellence",
        },
      ]}
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialOverlayCards
      tag="Community"
      title="What They Say"
      description="Join our happy regulars."
      testimonials={[
        {
>>>>>>> REPLACE
<<<<<<< SEARCH
          id: "2",
=======
          name: "Sarah J.",
          role: "Coffee Enthusiast",
          company: "Alkara Regular",
          rating: 5,
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=8nr62u",
        },
        {
          id: "2",
          name: "Marcus V.",
          role: "Architect",
          company: "Local Patron",
          rating: 5,
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=at5kyc",
        },
        {
>>>>>>> REPLACE
<<<<<<< SEARCH
          id: "4",
=======
          name: "Elena R.",
          role: "Writer",
          company: "Daily Commuter",
          rating: 5,
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=vdz1lu",
        },
        {
          id: "4",
          name: "David K.",
          role: "Student",
          company: "Study Lounge",
          rating: 5,
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=1x3fh0",
        },
        {
          id: "5",
          name: "Sophie L.",
          role: "Designer",
          company: "Weekend Guest",
          rating: 5,
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=m3njez",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSimple
      tag="Help"
      title="Frequently Asked"
      description="Get quick answers."
      items={[
        {
          question: "Do you offer oat milk?",
          answer: "Yes, we offer high-quality oat and almond milk alternatives at no extra charge.",
        },
        {
          question: "Can I reserve a table?",
          answer: "We welcome walk-ins only to ensure everyone has a chance to enjoy Alkara.",
        },
        {
          question: "Do you sell coffee beans?",
          answer: "Absolutely! We sell whole and ground beans roasted in-house.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCta
      tag="Visit Us"
      text="Come experience the Alkara difference today."
      primaryButton={{
        text: "Get Directions",
        href: "#",
      }}
      secondaryButton={{
        text: "Contact Support",
        href: "mailto:hello@alkara.com",
      }}
    />
  </div>
    </>
  );
}
