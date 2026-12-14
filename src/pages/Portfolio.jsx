
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const projects = [
  {
    title: 'Healthcare Management App',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
  },
  {
    title: 'AI Lead Generation Platform',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
  },
  {
    title: 'E-commerce Store',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
  },
  {
    title: 'Travel Agency Website',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop',
  },
  {
    title: 'Corporate Brand Site',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
  },
  {
    title: 'Team Collaboration Tool',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
  },
  {
    title: 'Streaming Platform UI',
    category: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=600&h=400&fit=crop',
  },
  {
    title: 'POS & Retail System',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1556740758-90decbd56d3b?w=600&h=400&fit=crop',
  },
  {
    title: 'Digital Marketing Dashboard',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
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
              <div key={p.title} className="group relative overflow-hidden rounded-2xl aspect-[4/3] reveal card-hover bg-slate-100">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    {p.category}
                  </span>
                  <h3 className="text-white font-bold text-lg">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-slate-500 mb-4">Want to see your project here?</p>
            <Button to="/contact" size="lg">Start Your Project</Button>
          </div>
        </div>
      </section>
    </>
  )
}
