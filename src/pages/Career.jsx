
import { Briefcase, Users, Rocket, Heart, Mail, ArrowRight } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const perks = [
  {
    icon: Rocket,
    title: 'Growth-Focused Opportunities',
    desc: 'Work on practical digital products and solutions designed to support businesses across different industries.',
  },
  {
    icon: Users,
    title: 'Collaborative Team',
    desc: 'Be part of a close-knit team where open communication, shared ideas and direct collaboration shape everyday work.',
  },
  {
    icon: Heart,
    title: 'Flexible Work Culture',
    desc: 'Enjoy a flexible work environment that encourages continuous learning, professional development and transparent communication.',
  },
  {
    icon: Briefcase,
    title: 'Diverse Project Experience',
    desc: 'Explore different technologies and business challenges through projects involving AI SEO & GEO, e-commerce and AI-powered marketing solutions.',
  },
]

export default function Career() {
  return (
    <>
      {/* Career Banner */}
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Careers"
            title="Build Your Future With Us"
            subtitle="Be part of a team creating digital experiences, innovative software and smarter marketing solutions."
            light
          />
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionTitle
            title="Why Work With True Web Software?"
            subtitle="Discover an environment where ideas, collaboration and continuous learning come together."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {perks.map((p) => (
              <div
                key={p.title}
                className="text-center p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-bold text-navy-900 mb-2">
                  {p.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Current Openings */}
          <div className="max-w-3xl mx-auto">
            <SectionTitle
              title="Current Opportunities"
              subtitle="Explore opportunities to become part of our growing team."
            />

            <div className="border border-slate-200 bg-slate-50 rounded-3xl p-8 sm:p-12 text-center">

              <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-8 h-8 text-orange-500" />
              </div>

              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600 bg-orange-50 px-4 py-2 rounded-xl mb-5">
                <span className="w-2 h-2 rounded-xl bg-orange-500" />
                No Current Openings
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
                We're Not Hiring Right Now
              </h3>

              <p className="text-slate-500 leading-relaxed max-w-xl mx-auto mb-8">
                We don't have any open positions at the moment. However,
                we're always interested in connecting with talented people
                who are passionate about technology, creativity and digital
                innovation. Check back later for future opportunities.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  href="mailto:info@truewebsoftware.com?subject=Career%20Inquiry"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </div>

            </div>
          </div>

          {/* Open Application */}
          <div className="text-center mt-14">
            <h3 className="text-xl font-bold text-navy-900 mb-2">
              Interested in Working With Us?
            </h3>

            <p className="text-slate-500 mb-5">
              Send us your resume and introduce yourself. We'd love to hear from you.
            </p>

            <a
              href="mailto:info@truewebsoftware.com?subject=General%20Job%20Application"
              className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
            >
              Send Your Resume
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>
    </>
  )
}
