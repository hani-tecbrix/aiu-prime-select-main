import { useEffect, useRef } from "react";

const CorporatePartners = () => {
  const partners = [
    "Government of Dubai",
    "Abu Dhabi Chamber",
    "Dubai Silicon Oasis",
    "DMCC",
    "Emirates NBD",
    "Dubai Economy",
    "RAKEZ",
    "Sharjah FDI",
    "Ministry of Economy",
    "Dubai Tourism",
    "ADGM",
    "DIFC",
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scroll = () => {
      scrollAmount += 0.5;
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
    };

    const interval = setInterval(scroll, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-background border-y">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Trusted Partners & Certifications
          </h2>
          <p className="font-inter text-muted-foreground text-lg max-w-2xl mx-auto">
            Working with government entities and leading corporations across the UAE
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-hidden"
            style={{ scrollBehavior: 'auto' }}
          >
            {/* Duplicate the partners array for seamless loop */}
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 h-32 bg-card border flex items-center justify-center px-8"
              >
                <div className="text-center">
                  <div className="font-playfair text-xl font-bold text-foreground/80">
                    {partner}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Verified Partner</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="font-inter text-sm text-muted-foreground mb-4">
            Licensed and regulated by UAE authorities
          </p>
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <div className="px-4 py-2 border rounded-full text-xs font-semibold">
              ISO 9001 Certified
            </div>
            <div className="px-4 py-2 border rounded-full text-xs font-semibold">
              PCI DSS Compliant
            </div>
            <div className="px-4 py-2 border rounded-full text-xs font-semibold">
              Trade License Verified
            </div>
            <div className="px-4 py-2 border rounded-full text-xs font-semibold">
              Dubai Chamber Member
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporatePartners;
