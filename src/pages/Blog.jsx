import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'

const posts = [
  {
    title: 'How AI is Changing Lead Generation for Small Businesses',
    excerpt: 'Discover practical ways to use AI chatbots and automation to generate more qualified leads without increasing your ad budget.',
    date: 'Nov 15, 2026',
    category: 'AI Marketing',
  },
  {
    title: '5 Website Mistakes That Kill Conversions',
    excerpt: 'Most small business websites look good but convert poorly. Here are the five most common issues and how to fix them.',
    date: 'Nov 8, 2026',
    category: 'Web Design',
  },
  {
    title: 'Google Ads vs Meta Ads: Which is Better in 2026?',
    excerpt: 'A practical comparison of Google and Meta advertising for local service businesses and e-commerce brands.',
    date: 'Oct 28, 2026',
    category: 'Paid Ads',
  },
  {
    title: 'Building a SaaS MVP in 30 Days',
    excerpt: 'Our step-by-step process for launching a minimum viable SaaS product quickly and validating demand early.',
    date: 'Oct 12, 2026',
    category: 'Development',
  },
]

export default function Blog() {
  return (
    <>
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Blog"
            title="Insights & Resources"
            subtitle="Practical tips on digital marketing, web development and growing your business online"
            light
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.title}
                className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-white"
              >
                <div className="h-48 bg-gradient-to-br from-navy-900 to-navy-800 flex items-center justify-center">
                  <span className="text-orange-400 text-sm font-semibold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-slate-400 mb-2">{post.date}</p>
                  <h3 className="text-lg font-bold text-navy-900 mb-2 leading-snug">{post.title}</h3>
                  <p className="text-sm text-slate-500 mb-4 leading-relaxed">{post.excerpt}</p>
                  <span className="text-orange-500 text-sm font-semibold hover:underline cursor-pointer">
                    Read more →
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 mb-3">Want more tips delivered to your inbox?</p>
            <Button to="/contact">Subscribe / Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  )
}
