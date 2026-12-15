
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

import bebobImage from '../assets/images/bebob.png'
import myServicesImage from '../assets/images/myservicesuae.png'
import lolsExportImage from '../assets/images/lolsexport.png'
import alRayahImage from '../assets/images/alrayah.png'
import valkyrieImage from '../assets/images/valkyrie.png'
import tropicoolImage from '../assets/images/tropicoolhire.png'
import tropicoolcoldroomsImage from '../assets/images/tropicoolcoldrooms.png'
import litAdvisoryImage from '../assets/images/litadvisorygroup.png'

const projects = [
  {
    title: 'BeBoB Design',
    category: 'Website',
    image: bebobImage,
  },
  {
    title: 'My Services UAE',
    category: 'Website',
    image: myServicesImage,
  },
  {
    title: 'LOLs Export',
    category: 'Website',
    image: lolsExportImage,
  },
  {
    title: 'Al Rayah',
    category: 'Website',
    image: alRayahImage,
  },
  {
    title: 'Valkyrie',
    category: 'Website',
    image: valkyrieImage,
  },
  {
    title: 'Tropicool Hire',
    category: 'Website',
    image: tropicoolImage,
  },
  {
    title: 'Tropicool Coldrooms',
    category: 'Website',
    image: tropicoolcoldroomsImage,
  },
  {
    title: 'Lit Advisory Group',
    category: 'Website',
    image: litAdvisoryImage,
  },
]

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null)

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
              <button
                key={p.title}
                type="button"
                onClick={() => setSelectedImage(p)}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] reveal card-hover bg-slate-100 block w-full text-left cursor-zoom-in"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    {p.category}
                  </span>

                  <h3 className="text-white font-bold text-lg">
                    {p.title}
                  </h3>

                  {/* <span className="text-white/80 text-sm mt-2">
                    Click to enlarge
                  </span> */}
                </div>
              </button>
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

      {/* Image Preview Popup */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 text-white text-4xl hover:text-orange-400 transition-colors"
          >
            &times;
          </button>

          <div
            className="w-full max-w-5xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />

            <h3 className="text-white text-xl font-bold mt-4">
              {selectedImage.title}
            </h3>
          </div>
        </div>
      )}
    </>
  )
}
