import { Code2, Smartphone, Brain, Search, Target, Cloud } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const services = [
  {
    icon: Code2,
    title: 'Website Development',
    desc: 'Custom websites, landing pages, and web applications built with modern technologies for maximum performance and conversion.',
    items: ['React & Next.js', 'WordPress & Shopify', 'E-commerce Solutions', 'Landing Pages', 'UI/UX Design'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile apps for iOS and Android that engage users and drive measurable business results.',
    items: ['React Native', 'Flutter Apps', 'iOS & Android Native', 'App Store Optimization', 'Maintenance & Updates'],
  },
  {
    icon: Brain,
    title: 'AI Marketing Solutions',
    desc: 'Leverage AI-powered tools and automation to generate qualified leads and convert them into paying customers at scale.',
    items: ['AI Chatbots', 'Marketing Automation', 'Lead Generation Funnels', 'Predictive Analytics', 'Personalized Campaigns'],
  },
  {
    icon: Search,
    title: 'SEO & Content Marketing',
    desc: 'Rank higher on search engines and attract sustainable organic traffic with data-driven SEO and high-quality content.',
    items: ['On-Page & Off-Page SEO', 'Content Strategy', 'Local SEO', 'Technical SEO', 'Link Building'],
  },
  {
    icon: Target,
    title: 'Paid Advertising',
    desc: 'High-ROI ad campaigns on Google, Meta and LinkedIn that maximize your ad spend and deliver predictable growth.',
    items: ['Google Ads', 'Facebook & Instagram Ads', 'LinkedIn Ads', 'Retargeting', 'Conversion Tracking'],
  },
  {
    icon: Cloud,
    title: 'SaaS Development',
    desc: 'Build scalable SaaS products and cloud solutions with clean architecture, robust APIs, and ongoing maintenance.',
    items: ['Custom SaaS Platforms', 'API Development', 'Cloud Solutions', 'Subscription Systems', 'Admin Dashboards'],
  },
]

export default function Services() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Services"
            title="What We Offer"
            subtitle="Comprehensive digital solutions for your business growth"
            light
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl card-hover reveal hover:border-orange-200 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 mb-5 leading-relaxed text-sm">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="text-orange-500 font-bold">→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-slate-500 mb-4">Ready to grow your business?</p>
            <Button to="/contact" size="lg">Get a Free Consultation</Button>
          </div>
        </div>
      </section>
    </>
  )
}
