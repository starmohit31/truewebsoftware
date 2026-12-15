
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { X } from 'lucide-react'

import bebobImage from '../assets/images/bebob.png'
import myServicesImage from '../assets/images/myservicesuae.png'
import lolsExportImage from '../assets/images/lolsexport.png'
import alRayahImage from '../assets/images/alrayah.png'
import valkyrieImage from '../assets/images/valkyrie.png'
import tropicoolHireImage from '../assets/images/tropicoolhire.png'
import tropicoolColdroomsImage from '../assets/images/tropicoolcoldrooms.png'
import litAdvisoryImage from '../assets/images/litadvisorygroup.png'

const projects = [
  { title: 'BeBoB Design', category: 'E-commerce Website', image: bebobImage },
  { title: 'My Services UAE', category: 'Business Website', image: myServicesImage },
  { title: 'LOLs Export', category: 'Business Website', image: lolsExportImage },
  { title: 'Al Rayah', category: 'Service Website', image: alRayahImage },
  { title: 'Valkyrie', category: 'Business Website', image: valkyrieImage },
  { title: 'Tropicool Hire', category: 'Service Website', image: tropicoolHireImage },
  { title: 'Tropicool Coldrooms', category: 'Business Website', image: tropicoolColdroomsImage },
  { title: 'Lit Advisory Group', category: 'Corporate Website', image: litAdvisoryImage },
]

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy-950 py-20">
        <SectionTitle
          badge="Portfolio"
          title="Our Recent Work"
          subtitle="A selection of projects we have delivered for clients across industries"
          light
        />
      </section>

      {/* Portfolio Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Project Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setSelectedImage(project)}
                className="group w-full text-left bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-orange-200 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 p-3">
                  <div className="w-full h-full bg-white rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Project Number */}
                  <span className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <span className="inline-block text-orange-600 bg-orange-50 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {project.category}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mt-4 group-hover:text-orange-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
              </button>
            ))}

          </div>

          {/* CTA Section */}
          <div className="mt-20 bg-navy-950 rounded-3xl px-6 py-12 md:px-12 md:py-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <span className="text-orange-400 text-sm font-semibold uppercase tracking-widest">
                Let's Work Together
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-white mt-3">
                Want to See Your Project Here?
              </h2>

              <p className="text-slate-300 max-w-xl mx-auto mt-4 mb-8">
                Have an idea in mind? Let's turn it into a powerful digital
                experience for your business.
              </p>

              <Button to="/contact">
                Start Your Project
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <div
            className="w-full max-w-6xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />

            <div className="text-center mt-5">
              <p className="text-orange-400 text-sm font-medium">
                {selectedImage.category}
              </p>

              <h3 className="text-white text-xl md:text-2xl font-bold mt-1">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
