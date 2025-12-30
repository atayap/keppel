import React from 'react';

type Partner = {
  name: string;
  logo: string;
};

const partners: Partner[] = [
  {
    name: 'Bank Central Asia',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg',
  },
  {
    name: 'Bank Mandiri',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Bank_Mandiri_logo_2016.svg/250px-Bank_Mandiri_logo_2016.svg.png?20211228163717',
  },
  {
    name: 'Total Bangun Persada',
    logo: 'https://storage.googleapis.com/studio-design-asset-files/projects/d7WlD58MWV/s-110x45_3c07d32b-bd2d-4107-9777-bc1c88a5d035.svg',
  },
  {
    name: 'Jones Lang LaSalle (JLL)',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/JLL_logo.svg/330px-JLL_logo.svg.png?20180713034945',
  },
  {
    name: 'CBRE',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/CBRE_Group_logo_%28till_2021%29.svg/120px-CBRE_Group_logo_%28till_2021%29.svg.png?20170104233741',
  },
  {
    name: 'Colliers',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Colliers_logo.svg/250px-Colliers_logo.svg.png?20210430151821',
  },
  {
    name: 'Sinar Mas Land',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sinar_Mas_Land_Logo.png/960px-Sinar_Mas_Land_Logo.png?20190223023812',
  },
  {
    name: 'Ciputra Group',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Ciputra.svg/960px-Ciputra.svg.png?20221017131012',
  },
];

const Partners = () => {
  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="container px-6 mx-auto md:px-12">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="text-xs font-medium tracking-widest text-gray-400 uppercase">
            Trusted by Industry Leaders
          </p>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-70">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center w-32 h-12 transition-all duration-300 grayscale hover:grayscale-0"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="object-contain transition-all duration-300 max-h-10 hover:opacity-100"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Demo note */}
        <p className="mt-8 text-xs text-center text-gray-400">
          Logos are used for demonstration purposes only.
        </p>

      </div>
    </section>
  );
};

export default Partners;
