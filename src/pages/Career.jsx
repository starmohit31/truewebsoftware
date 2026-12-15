
import {
  Briefcase,
  Users,
  Rocket,
  Heart,
  Mail,
  ArrowRight,
  CheckCircle2,
  Send,
} from 'lucide-react'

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

const highlights = [
  'Opportunities to learn and grow',
  'Collaborative working environment',
  'Exposure to diverse digital projects',
]

export default function Career() {
  return (
    <>
      {/* Career Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Careers"
            title={
              <>
                Build Your Future <span className="text-orange-400">With Us</span>
              </>
            }
            subtitle="Be part of a team creating digital experiences, innovative software and smarter marketing solutions."
            light
          />

          <a
            href="#opportunities"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-orange-500/20"
          >
            Explore Opportunities
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionTitle
            badge="Our Work Culture"
            title="Why Work With True Web Software?"
            subtitle="Discover an environment where ideas, collaboration and continuous learning come together."
          />

          {/* Perks Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {perks.map((perk, index) => {
              const Icon = perk.icon

              return (
                <article
                  key={perk.title}
                  className="group relative overflow-hidden bg-white border border-slate-200/80 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <span className="absolute top-5 right-6 text-4xl font-bold text-slate-100 group-hover:text-orange-100 transition-colors">
                    0{index + 1}
                  </span>

                  <div className="relative w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-lg font-bold text-navy-900 mb-3">
                    {perk.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-7">
                    {perk.desc}
                  </p>

                  <div className="w-10 h-1 rounded-full bg-orange-500 mt-6 group-hover:w-16 transition-all duration-300" />
                </article>
              )
            })}
          </div>

          {/* Work Culture Highlights */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-20">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 mb-4">
                <span className="w-8 h-[2px] bg-orange-500" />
                GROW WITH US
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 leading-tight mb-5">
                Bring Your Ideas.
                <span className="text-orange-500"> Build What's Next.</span>
              </h2>

              <p className="text-slate-500 leading-7 mb-7">
                At True Web Software, we believe that meaningful digital
                solutions begin with curious minds and collaborative thinking.
                We value people who enjoy learning, solving problems and
                contributing to real-world projects.
              </p>

              <div className="space-y-4">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-orange-100/60 rounded-[2rem] rotate-3" />

              <div className="relative bg-navy-950 rounded-3xl p-8 sm:p-10 overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-orange-500/15 blur-2xl" />

                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/15 flex items-center justify-center mb-7">
                    <Users className="w-7 h-7 text-orange-400" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    Your Skills Can Make a Difference
                  </h3>

                  <p className="text-slate-300 leading-7 mb-8">
                    Whether you are a developer, designer or digital marketing
                    professional, we welcome people who are passionate about
                    creating useful digital experiences.
                  </p>

                  <div className="border-t border-white/10 pt-6">
                    <p className="text-orange-400 text-sm font-semibold mb-2">
                      HAVE SOMETHING TO OFFER?
                    </p>
                    <p className="text-white font-medium">
                      Introduce yourself and share your work with our team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Current Openings */}
          <div id="opportunities" className="max-w-4xl mx-auto mt-24 scroll-mt-24">
            <SectionTitle
              badge="Join Our Team"
              title="Current Opportunities"
              subtitle="Explore opportunities to become part of our growing team."
            />

            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-sm mt-10">
              <div className="absolute -top-20 -right-20 w-56 h-56 bg-orange-100/70 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-20 w-56 h-56 bg-blue-50 rounded-full blur-3xl" />

              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-8 h-8 text-orange-500" />
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-100 px-4 py-2 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  No Current Openings
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
                  We're Not Hiring Right Now
                </h3>

                <p className="text-slate-500 leading-7 max-w-xl mx-auto mb-8">
                  We don't have any open positions at the moment. However,
                  we're always interested in connecting with talented people
                  who are passionate about technology, creativity and digital
                  innovation. Check back later for future opportunities.
                </p>

                <Button href="mailto:info@truewebsoftware.com?subject=Career%20Inquiry">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </div>
            </div>
          </div>

          {/* Open Application CTA */}
          <div className="relative overflow-hidden bg-navy-950 rounded-3xl p-8 sm:p-12 mt-16 text-center">
            <div className="absolute -top-24 -right-16 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/15 flex items-center justify-center mx-auto mb-6">
                <Send className="w-7 h-7 text-orange-400" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Interested in Working With Us?
              </h3>

              <p className="text-slate-300 leading-7 mb-8">
                Even when there are no active vacancies, you can share your
                resume and introduce yourself. We'd love to hear about your
                skills and experience.
              </p>

              <a
                href="mailto:info@truewebsoftware.com?subject=General%20Job%20Application"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-orange-500/20"
              >
                Send Your Resume
                <ArrowRight className="w-4 h-4" />
              </a>

              <p className="text-xs text-slate-400 mt-5">
                Email your resume to info@truewebsoftware.com
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
