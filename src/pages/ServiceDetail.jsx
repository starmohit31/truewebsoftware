
import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
  Code2,
  Globe,
} from 'lucide-react'

import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import { services, processIcons } from '../data/services'

const projectDescriptions = {
  'Corporate Brand Site': 'A structured web presence for a business brand.',
  'E-commerce Store': 'A shopping experience focused on product discovery and checkout.',
  'Travel Agency Website': 'A service-led website for exploring travel offerings.',
  'Healthcare Management App': 'A mobile product concept for healthcare workflows.',
  'POS & Retail System': 'A retail-focused application concept.',
  'Team Collaboration Tool': 'A SaaS product concept for team workflows.',
  'AI Lead Generation Platform': 'A platform concept for organizing and qualifying leads.',
  'Digital Marketing Dashboard': 'A dashboard concept for campaign visibility and reporting.',
}

// Reusable section heading
function SectionIntro({ eyebrow, title, description, light = false }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      <span
        className={`inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-xs font-bold uppercase tracking-wider ${
          light
            ? 'bg-orange-500/15 text-orange-300 border border-orange-400/20'
            : 'bg-orange-50 text-orange-600'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
        {eyebrow}
      </span>

      <h2
        className={`text-3xl sm:text-4xl font-bold mb-4 ${
          light ? 'text-white' : 'text-[#0B1A33]'
        }`}
      >
        {title}
      </h2>

      <p className={`leading-relaxed ${light ? 'text-white/60' : 'text-slate-500'}`}>
        {description}
      </p>
    </div>
  )
}

// Service banner with breadcrumb
function ServiceBanner({ service }) {
  return (
    <section className="bg-navy-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionTitle
          badge="Our Services"
          title={service.title}
          subtitle={service.desc}
          light
        />

        <nav aria-label="Breadcrumb" className="mt-6">
          <ol className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <li>
              <Link
                to="/"
                className="text-white/60 hover:text-orange-400 transition-colors"
              >
                Home
              </Link>
            </li>

            <li className="text-white/40">/</li>

            <li>
              <Link
                to="/services"
                className="text-white/60 hover:text-orange-400 transition-colors"
              >
                Services
              </Link>
            </li>

            <li className="text-white/40">/</li>

            <li className="text-orange-400 font-semibold" aria-current="page">
              {service.shortTitle}
            </li>
          </ol>
        </nav>
      </div>
    </section>
  )
}

function ServiceDetailContent({ service }) {
  useEffect(() => {
    document.title = service.metaTitle

    let description = document.querySelector('meta[name="description"]')

    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }

    description.setAttribute('content', service.metaDescription)

    return () => {
      document.title =
        'TrueWebSoftware | AI-Powered Digital Marketing & SaaS Solutions'
    }
  }, [service])

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)

  return (
    <>
      {/* Service Banner */}
      <ServiceBanner service={service} />

      {/* Overview Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-wider uppercase rounded-full bg-orange-500 text-white">
              OVERVIEW
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1A33] mb-5">
              A practical solution for your next stage of growth.
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              {service.intro}
            </p>

            <p className="text-slate-600 leading-relaxed">
              {service.intro2}
            </p>

            <Button to="/contact" className="mt-7" size="md">
              Talk to Our Team <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid gap-4">
            {service.outcomes.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm card-hover reveal"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-bold">
                  0{index + 1}
                </div>

                <p className="font-semibold text-[#0B1A33]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="What we offer"
            title={`Everything you need for ${service.shortTitle.toLowerCase()}`}
            description="A focused set of capabilities that can be combined around your goals, audience and project scope."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offers.map(([title, description, CardIcon], index) => (
              <article
                key={title}
                className="group relative bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-100 transition-all duration-300 overflow-hidden card-hover reveal"
              >
                <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-orange-50 group-hover:bg-orange-100/80 transition-colors" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md shadow-orange-500/20">
                    <CardIcon className="w-6 h-6 text-white" />
                  </div>

                  <span className="text-xs font-bold tracking-wider text-orange-500">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-[#0B1A33] mt-1 mb-2">
                    {title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Technology stack"
            title="The right tools for the right job"
            description="We select technologies according to the product requirements, integration needs and long-term maintainability."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {service.technologies.map(([name, detail]) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-5 text-center border border-slate-100 shadow-sm card-hover reveal"
              >
                <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>

                <h3 className="font-bold text-[#0B1A33] text-sm mb-1">
                  {name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="How we work"
            title="A clear process from first conversation to launch"
            description="Every engagement is shaped around its scope, with regular checkpoints to keep decisions and delivery aligned."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {service.process.map(([title, description], index) => {
              const StepIcon = processIcons[index]

              return (
                <div
                  key={title}
                  className="relative bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100 reveal"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                      {StepIcon && <StepIcon className="w-5 h-5" />}
                    </div>

                    <span className="text-2xl font-bold text-orange-500/25">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-bold text-[#0B1A33] mb-2">{title}</h3>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    {description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#0B1A33] relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-orange-500/10 blur-3xl rounded-full -right-20 -top-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Why TrueWebSoftware"
            title="A partner focused on the outcome, not just the deliverable."
            description="Good execution starts with understanding what success means for your business."
            light
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex gap-3 p-5 rounded-2xl bg-white/[0.05] border border-white/10 reveal"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />

                <p className="text-sm text-white/75 leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      {/* <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Selected work"
            title="Ideas brought into the digital world"
            description="Explore examples from the existing TrueWebSoftware portfolio that relate to this service."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {service.projects.map((project, index) => (
              <Link
                to="/portfolio"
                key={project}
                className="group rounded-2xl p-6 border border-slate-100 bg-[#F8FAFC] hover:bg-white hover:shadow-xl transition-all card-hover reveal"
              >
                <div className="h-36 rounded-xl bg-gradient-to-br from-[#0B1A33] to-[#1E3A5F] flex items-center justify-center mb-5 relative overflow-hidden">
                  <div className="absolute w-40 h-40 rounded-full border border-white/10" />
                  <div className="absolute w-28 h-28 rounded-full border border-orange-400/20" />

                  <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Globe className="w-7 h-7 text-white" />
                  </div>

                  <span className="absolute bottom-3 right-4 text-[10px] tracking-widest uppercase text-white/40">
                    Project 0{index + 1}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#0B1A33] mb-1">
                      {project}
                    </h3>

                    <p className="text-xs text-slate-500">
                      {projectDescriptions[project]}
                    </p>
                  </div>

                  <ArrowUpRight className="w-5 h-5 text-orange-500 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-9">
            <Button to="/portfolio" variant="outline">
              Explore Portfolio <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section> */}

      {/* FAQs */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="FAQs"
            title="Questions about this service?"
            description="A few useful details to help you plan your next step."
          />

          <div className="space-y-3">
            {service.faqs.map(([question, answer], index) => (
              <details
                key={question}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden reveal"
                open={index === 0}
              >
                <summary className="list-none cursor-pointer flex items-center justify-between gap-5 px-6 py-5 font-semibold text-[#0B1A33]">
                  <span className="flex items-start gap-3">
                    <span className="text-orange-500 text-sm mt-0.5">
                      0{index + 1}
                    </span>
                    {question}
                  </span>

                  <ChevronDown className="w-5 h-5 text-orange-500 shrink-0 transition-transform group-open:rotate-180" />
                </summary>

                <div className="px-6 pb-5 pl-14 text-sm text-slate-500 leading-relaxed">
                  {answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B1A33] px-7 py-12 sm:px-12 sm:py-14 text-center relative overflow-hidden">
            <div className="absolute w-64 h-64 rounded-full bg-orange-500/10 blur-3xl -top-28 -right-16" />

            <div className="relative max-w-2xl mx-auto">
              <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-orange-500/15 border border-orange-400/20 text-orange-300 text-xs font-bold tracking-wider uppercase">
                Let's build something useful
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to get started with {service.shortTitle}?
              </h2>

              <p className="text-white/60 leading-relaxed mb-8">
                Tell us what you are working towards. We'll discuss your requirements and help you identify a practical next step.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <Button to="/contact" size="lg">
                  Get a Free Consultation <ArrowRight className="w-4 h-4" />
                </Button>

                <Button
                  href="tel:+918090212521"
                  variant="ghost"
                  size="lg"
                  className="border border-white/20"
                >
                  Call Our Team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
            <div>
              <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                Explore more
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1A33] mt-2">
                Related services
              </h2>
            </div>

            <Link
              to="/services"
              className="text-sm font-semibold text-orange-500 inline-flex items-center gap-2"
            >
              All services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {relatedServices.map((item) => {
              const RelatedIcon = item.icon

              return (
                <Link
                  to={`/services/${item.slug}`}
                  key={item.slug}
                  className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-lg hover:border-orange-100 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center shrink-0">
                    <RelatedIcon className="w-5 h-5 text-white" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-[#0B1A33] text-sm">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <ArrowRight className="w-4 h-4 text-orange-500 shrink-0" />
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()

  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return <Navigate to="/services" replace />
  }

  return <ServiceDetailContent service={service} />
}
