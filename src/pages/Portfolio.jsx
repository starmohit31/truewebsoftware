
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

import bebobImage from '../assets/images/bebob.png'
import myServicesImage from '../assets/images/myservicesuae.png'
import lolsExportImage from '../assets/images/lolsexport.png'
import alRayahImage from '../assets/images/alrayah.png'
import valkyrieImage from '../assets/images/valkyrie.png'
import tropicoolImage from '../assets/images/tropicoolhire.png'
import litAdvisoryImage from '../assets/images/litadvisorygroup.png'

const projects = [
  {
    title: 'BeBoB Design',
    category: 'Website',
    image: bebobImage,
    link: 'https://bebob.eu/',
  },
  {
    title: 'My Services UAE',
    category: 'Website',
    image: myServicesImage,
    link: 'https://myservicesuae.com/',
  },
  {
    title: 'LOLs Export',
    category: 'Website',
    image: lolsExportImage,
    link: 'https://www.lolsexport.com/',
  },
  {
    title: 'Al Rayah',
    category: 'Website',
    image: alRayahImage,
    link: 'https://alrayah.ae/',
  },
  {
    title: 'Valkyrie',
    category: 'Website',
    image: valkyrieImage,
    link: 'https://valkyrie.ae/',
  },
  {
    title: 'Tropicool Hire',
    category: 'Website',
    image: tropicoolImage,
    link: 'https://www.tropicoolhire.com.au/',
  },
  {
    title: 'Lit Advisory Group',
    category: 'Website',
    image: litAdvisoryImage,
    link: 'https://litadvisorygroup.com/',
  },
]

export default function Portfolio() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Portfolio"
            title="Our Recent Work"
            subtitle="A selection of projects we have delivered for clients across industries"
            light
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <a
                key={p.title}
                href={p.link || undefined}
                target={p.link ? '_blank' : undefined}
                rel={p.link ? 'noopener noreferrer' : undefined}
                aria-label={p.link ? `Visit ${p.title} website` : p.title}
                className={`group relative overflow-hidden rounded-2xl aspect-[4/3] reveal card-hover bg-slate-100 block ${p.link ? 'cursor-pointer' : 'cursor-default'
                  }`}
                onClick={!p.link ? (e) => e.preventDefault() : undefined}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    {p.category}
                  </span>

                  <h3 className="text-white font-bold text-lg">
                    {p.title}
                  </h3>

                  {p.link && (
                    <span className="text-white/80 text-sm mt-2">
                      Visit Website →
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-slate-500 mb-4">
              Want to see your project here?
            </p>
            <Button to="/contact" size="lg">
              Start Your Project
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
