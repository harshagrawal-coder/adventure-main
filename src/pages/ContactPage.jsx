import ContactCTASection from "../components/contact/ContactCTASection";
import ContactForm from "../components/contact/ContactForm";
import ContactHeroSection from "../components/contact/ContactHeroSection";
import ContactInfo from "../components/contact/ContactInfo";
import MapSection from "../components/contact/MapSection";

const ContactPage = () => (
  <>
    <ContactHeroSection />

    <section className="relative overflow-hidden bg-gradient-to-br from-white via-orange-50/45 to-sky-50/45 py-16 md:py-24">
      <div className="absolute left-0 top-10 h-56 w-56 rounded-full bg-orange-200/25 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-200/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
          <ContactForm />

          <div className="space-y-8">
            <ContactInfo />
            <MapSection />
          </div>
        </div>
      </div>
    </section>

    <ContactCTASection />
  </>
);

export default ContactPage;
