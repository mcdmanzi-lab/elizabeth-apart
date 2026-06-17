import { Activity, Key, Shield, MapPin, Building2, Landmark } from 'lucide-react';

export default function Overview() {
  const highlights = [
    {
      title: 'Premium Amenities',
      description: 'Pamper yourself in our world-class facilities. Enjoy our private heated swimming pool, fully-equipped gym with state-of-the-art cardiovascular and weight infrastructure, secure underground parking, and a premium 24h reception concierge ready to assist check-ins.',
      icon: Activity,
      details: ['Private Gym', 'Sparkling Pool', '24h Reception', 'Gated Parking']
    },
    {
      title: 'Fully Furnished Units',
      description: 'Step into styled residences. Every unit features a premium fitted kitchenette (built-in microwave and oven), high-grade laundry washing machine, metallic appliances, luxury custom furniture, deep luxury bedding, and beautiful private balconies capturing scenic green golf club views.',
      icon: Key,
      details: ['Laundry In-Suite', 'Bespoke Balcony', 'Full Cooking Setup', 'High-Speed Wi-Fi']
    },
    {
      title: 'Prime Investment Option',
      description: 'Elizabeth Golf Apartment represents a cornerstone of high-yield Kigali real-estate wealth. Positioned in the prime diplomatic zone, it caters perfectly to long-term expatriates, international executives, embassy families, as well as highly active premium digital nomads.',
      icon: Shield,
      details: ['Expat Preferred', 'Premium Diplomatic Zone', 'High Rental Yields', 'Stable Asset Growth']
    }
  ];

  return (
    <section id="overview" className="py-24 bg-golf-sand text-[#121E15] relative overflow-hidden">
      {/* Background visual watermarks */}
      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-12 translate-y-12">
        <Landmark className="h-96 w-96 text-golf-green" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Presentation Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-5">
            <p className="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">
              The Finest Address in Kigali
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green leading-tight">
              An Elevated Sanctuary in Nyarutarama
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-gray-700 text-base sm:text-lg leading-relaxed mb-6 font-light">
              Superbly situated in the ultra-prestigious sector of <strong>Nyarutarama, Kigali</strong>, Elizabeth Golf Apartment combines modern architectural intelligence with unmatched residential safety. Highly praised for its paved, walkable lanes, the property is situated just minutes from the high-activity <strong>MTN Shopping Center</strong>, cozy gourmet coffee shops, standard embassies, and globally recognized international academies.
            </p>
            <div className="flex flex-wrap gap-4 text-gray-800 text-xs font-medium tracking-wide">
              <span className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-full border border-gray-200 shadow-sm">
                <MapPin className="h-4 w-4 text-golf-gold" />
                <span>Minutes to MTN Center</span>
              </span>
              <span className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-full border border-gray-200 shadow-sm">
                <Building2 className="h-4 w-4 text-golf-gold" />
                <span>Prime Expat Haven</span>
              </span>
              <span className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-full border border-gray-200 shadow-sm">
                <Shield className="h-4 w-4 text-golf-gold" />
                <span>24/7 Security Enclave</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3-Column Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-md border border-gray-200 shadow-xl p-8 transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-sm bg-golf-green/5 flex items-center justify-center text-golf-green mb-6 border border-golf-green/10">
                  <item.icon className="h-6 w-6 text-golf-green" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-golf-green tracking-wide">
                  {item.title}
                </h3>
                <p className="font-sans text-[#4A5E4F] text-sm leading-relaxed mb-6 font-light">
                  {item.description}
                </p>
              </div>

              {/* Tag/Details Pill Blocks */}
              <div className="border-t border-gray-100 pt-5 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {item.details.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-sans tracking-wide bg-golf-sand text-golf-green px-2.5 py-1 rounded-sm border border-golf-green/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
