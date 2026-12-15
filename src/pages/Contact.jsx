
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { Phone, Mail, MapPin, Clock, CheckCircle2, Shield, Zap, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero banner */}
      <section className="bg-navy-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            badge="Contact Us"
            title="Get In Touch"
            subtitle="Ready to grow your business? Let's talk!"
            light
          />
        </div>
      </section>

      {/* Info cards - same as homepage */}
      <section className="py-12 bg-[#F8FAFC] -mt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Phone, title: 'Phone', value: '+91 9871734368', href: 'tel:+919871734368' },
              { icon: Mail, title: 'Email', value: 'info@truewebsoftware.com', href: 'mailto:info@truewebsoftware.com' },
              { icon: MapPin, title: 'Location', value: 'III H-198, Second Floor, Office No. - 2, Rakesh Marg, Nehru Nagar, Ghaziabad - 201001' },
              { icon: Clock, title: 'Working Hours', value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday: Closed' },
            ].map((c, i) => (
              <div
                key={c.title}
                className={`reveal reveal-delay-${i + 1} card-hover bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center`}
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-4 shadow-md shadow-orange-500/20">
                  <c.icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-[#0B1A33] mb-1">{c.title}</h4>
                {c.href ? (
                  <a href={c.href} className="text-sm text-slate-500 hover:text-orange-500 whitespace-pre-line transition-colors">
                    {c.value}
                  </a>
                ) : (
                  <p className="text-sm text-slate-500 whitespace-pre-line">{c.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map style section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left info */}
            <div className="lg:col-span-2 reveal">
              <h2 className="text-2xl font-bold text-[#0B1A33] mb-3">Send us a message</h2>
              <p className="text-slate-500 mb-6 leading-relaxed text-[15px]">
                Have a project in mind or need a free consultation? Fill out the form and our team will get back to you within 2 hours during business days.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0B1A33]">Call / WhatsApp</p>
                    <a href="tel:+919871734368" className="text-sm text-slate-500 hover:text-orange-500">+91 9871734368</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0B1A33]">Email us</p>
                    <a href="mailto:info@truewebsoftware.com" className="text-sm text-slate-500 hover:text-orange-500">info@truewebsoftware.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0B1A33]">Visit us</p>
                    <p className="text-sm text-slate-500">III H-198, Second Floor, Office No. - 2, Rakesh Marg, Nehru Nagar, Ghaziabad - 201001</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-orange-400" /> 100% Secure</span>
                <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-orange-400" /> No Spam</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-orange-400" /> Reply in 2 hrs</span>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 reveal reveal-delay-2">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-16 animate-scale-in">
                    <div className="w-16 h-16 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-9 h-9 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B1A33] mb-2">Message Sent!</h3>
                    <p className="text-slate-500">Thank you for reaching out. We will get back to you shortly.</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                      className="mt-6 text-sm text-orange-500 font-semibold hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                        <input
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                        <input
                          required
                          type="email"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                          placeholder="you@email.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
                        <input
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                          placeholder="How can we help?"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition resize-none"
                        placeholder="Tell us about your project or query..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block px-5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-orange-500 text-white">
              Find Us
            </span>

            <h2 className="text-3xl font-bold text-[#0B1A33] mt-2">
              Visit Our Office
            </h2>

            <p className="text-slate-500 mt-3">
              Find our office in Nehru Nagar, Ghaziabad.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
            <iframe
              title="TrueWebSoftware Office Location"
              src="https://www.google.com/maps?q=III%20H-198%2C%20Second%20Floor%2C%20Office%20No.%202%2C%20Rakesh%20Marg%2C%20Nehru%20Nagar%2C%20Ghaziabad%20201001&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  )
}
