
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  BookOpen,
  Sparkles,
  Code2,
  Smartphone,
  Brain,
  Search,
  Megaphone,
} from 'lucide-react'

import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const posts = [
  {
    title: 'AI SEO & GEO: How to Get Your Business Featured in AI Search Results',
    excerpt:
      'Learn how AI-powered search is changing online visibility and how businesses can optimize their content for Google, ChatGPT and other AI-driven search experiences.',
    date: 'Dec 15, 2026',
    category: 'AI SEO & GEO',
    readTime: '7 min read',
    icon: Sparkles,
    number: '01',
  },
  {
    title: 'Website Development: 7 Essential Features Every Business Website Needs',
    excerpt:
      'Explore the essential elements of a professional business website, from responsive design and fast loading to user experience, security and conversion-focused layouts.',
    date: 'Dec 12, 2026',
    category: 'Website Development',
    readTime: '6 min read',
    icon: Code2,
    number: '02',
  },
  {
    title: 'Mobile App Development: Native vs Cross-Platform Apps',
    excerpt:
      'Understand the differences between native and cross-platform mobile app development, including performance, development costs and choosing the right approach for your business.',
    date: 'Dec 10, 2026',
    category: 'Mobile App Development',
    readTime: '8 min read',
    icon: Smartphone,
    number: '03',
  },
  {
    title: 'AI Marketing Solutions: How Automation Can Improve Marketing Efficiency',
    excerpt:
      'Discover how AI tools, marketing automation and intelligent workflows can help businesses streamline campaigns, understand customers and improve marketing operations.',
    date: 'Dec 8, 2026',
    category: 'AI Marketing Solutions',
    readTime: '7 min read',
    icon: Brain,
    number: '04',
  },
  {
    title: 'SEO & Content Marketing: Building Long-Term Organic Visibility',
    excerpt:
      'Learn how keyword research, helpful content, technical SEO and a consistent content strategy work together to attract relevant visitors and build organic search visibility.',
    date: 'Dec 5, 2026',
    category: 'SEO & Content Marketing',
    readTime: '8 min read',
    icon: Search,
    number: '05',
  },
  {
    title: 'Paid Advertising: Google Ads vs Meta Ads for Business Growth',
    excerpt:
      'Compare Google Ads and Meta Ads to understand audience targeting, campaign objectives, budget planning and which advertising platform may suit your business goals.',
    date: 'Dec 2, 2026',
    category: 'Paid Advertising',
    readTime: '7 min read',
    icon: Megaphone,
    number: '06',
  },
]

export default function Blog() {
  return (
    <>
      {/* Blog Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Our Blog"
            title={
              <>
                Insights & <span className="text-orange-400">Resources</span>
              </>
            }
            subtitle="Explore practical insights on AI marketing, website development, digital strategy and growing your business online."
            light
          />
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Intro */}
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 mb-3">
              <span className="w-8 h-[2px] bg-orange-500" />
              LATEST ARTICLES
              <span className="w-8 h-[2px] bg-orange-500" />
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
              Ideas That Help Your Business Grow
            </h2>

            <p className="text-slate-500 leading-7">
              Learn about digital trends, practical strategies and technology
              solutions that can help your business move forward.
            </p>
          </div>

          {/* Posts Grid - 3 Cards Per Row on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {posts.map((post) => {
              const Icon = post.icon

              return (
                <article
                  key={post.title}
                  className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  {/* Card Visual */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0B1A33] via-[#142D50] to-[#203F68] flex items-center justify-center">

                    <div className="absolute -top-16 -right-12 w-48 h-48 rounded-full bg-orange-500/20 blur-3xl group-hover:scale-150 transition-transform duration-700" />

                    <div className="absolute -bottom-16 -left-12 w-48 h-48 rounded-full bg-blue-400/15 blur-3xl" />

                    <span className="absolute top-4 left-5 text-5xl font-extrabold text-white/10">
                      {post.number}
                    </span>

                    <div className="relative w-20 h-20 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                      <Icon className="w-9 h-9 text-orange-400" />
                    </div>

                    <span className="absolute bottom-4 left-5 right-5">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-orange-500 text-white text-[11px] font-bold uppercase tracking-wide shadow-lg">
                        {post.category}
                      </span>
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">

                    {/* Date & Reading Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5 text-orange-500" />
                        {post.date}
                      </span>

                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Clock3 className="w-3.5 h-3.5 text-orange-500" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-navy-900 leading-snug mb-3 group-hover:text-orange-600 transition-colors">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-500 leading-6 mb-6">
                      {post.excerpt}
                    </p>

                    {/* Bottom */}
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-orange-500">
                        Article coming soon
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>

                  </div>
                </article>
              )
            })}
          </div>

          {/* Contact CTA */}
          <div className="relative overflow-hidden bg-navy-950 rounded-3xl p-8 sm:p-12 mt-16 text-center">

            <div className="absolute -top-20 -right-16 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative max-w-2xl mx-auto">

              <div className="w-14 h-14 rounded-2xl bg-orange-500/15 flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-7 h-7 text-orange-400" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Have a Project in Mind?
              </h2>

              <p className="text-slate-300 leading-7 mb-8">
                Let's discuss how the right technology and digital strategy
                can support your business goals.
              </p>

              <Button to="/contact">
                Talk to Our Team
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

            </div>
          </div>

        </div>
      </section>
    </>
  )
}
