import { Briefcase, Users, Rocket, Heart } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const openings = [
  {
    title: 'React / Frontend Developer',
    type: 'Full-time · Remote / Noida',
    desc: 'Build modern, high-performance interfaces with React, Tailwind and TypeScript.',
  },
  {
    title: 'Digital Marketing Executive',
    type: 'Full-time · Noida',
    desc: 'Run Google & Meta ads, SEO campaigns and content strategies for our clients.',
  },
  {
    title: 'UI/UX Designer',
    type: 'Full-time / Freelance',
    desc: 'Design clean, conversion-focused interfaces for websites and mobile apps.',
  },
  {
    title: 'Internship – Web Development',
    type: 'Internship · 3–6 months',
    desc: 'Learn by building real client projects under mentorship of senior developers.',
  },
]

const perks = [
  { icon: Rocket, title: 'Growth Focused', desc: 'Work on real products used by businesses across India.' },
  { icon: Users, title: 'Small Team', desc: 'Direct impact and close collaboration with founders.' },
  { icon: Heart, title: 'Flexible Culture', desc: 'Hybrid work, learning budget and open communication.' },
  { icon: Briefcase, title: 'Diverse Projects', desc: 'From SaaS to e-commerce to AI marketing tools.' },
]

export default function Career() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Career"
            title="Join Our Team"
            subtitle="Help us build the next generation of digital products and marketing solutions"
            light
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Why Work With Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {perks.map((p) => (
              <div key={p.title} className="text-center p-6 rounded-2xl border border-slate-100 bg-slate-50">
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500">{p.desc}</p>
              </div>
            ))}
          </div>

          <SectionTitle title="Open Positions" subtitle="We are always looking for talented people" />
          <div className="space-y-4 max-w-3xl mx-auto">
            {openings.map((job) => (
              <div
                key={job.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <h3 className="font-bold text-navy-900 text-lg">{job.title}</h3>
                  <p className="text-sm text-orange-500 font-medium mt-0.5">{job.type}</p>
                  <p className="text-sm text-slate-500 mt-2">{job.desc}</p>
                </div>
                <Button href="mailto:truewebsoftwareinn@gmail.com?subject=Application - ${job.title}" size="sm" className="shrink-0">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 mb-3">Don't see a role that fits? Send us your resume anyway.</p>
            <Button href="mailto:truewebsoftwareinn@gmail.com">Send Open Application</Button>
          </div>
        </div>
      </section>
    </>
  )
}
