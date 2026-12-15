
import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  X,
  Send,
  MessageCircle,
  User,
  ArrowRight,
  Sparkles,
  Headphones,
  Plus,
  LogOut,
  Phone,
  Mail,
} from 'lucide-react'

const CONTACT = {
  phone: '+919871734368',
  whatsapp: 'https://wa.me/919871734368',
  email: 'info@truewebsoftware.com',
}

const services = [
  'AI SEO & GEO',
  'Website Development',
  'Mobile App Development',
  'AI Marketing Solutions',
  'SEO & Content Marketing',
  'Paid Advertising',
]

const serviceResponses = {
  'AI SEO & GEO':
    'We help businesses improve their visibility across search engines and AI-powered platforms using SEO, Generative Engine Optimization (GEO), and content strategies.',

  'Website Development':
    'We build modern, responsive and SEO-friendly websites using React, WordPress and other technologies. Our websites are designed to improve your online presence, user experience and lead generation.',

  'Mobile App Development':
    'We develop user-friendly mobile applications with modern interfaces, reliable functionality and scalable architecture for your business.',

  'AI Marketing Solutions':
    'Our AI-powered marketing solutions help automate workflows, improve lead generation and make marketing campaigns more effective.',

  'SEO & Content Marketing':
    'We improve organic search visibility through technical SEO, keyword research, content optimization, on-page SEO and strategic content marketing.',

  'Paid Advertising':
    'We create and manage performance-focused advertising campaigns across Google Ads and social platforms to help businesses reach potential customers.',
}

const welcomeMessages = () => [
  {
    id: Date.now(),
    sender: 'bot',
    text: 'Hi there! 👋 Welcome to True Web Software.',
  },
  {
    id: Date.now() + 1,
    sender: 'bot',
    text: 'What are you looking for today? Select a service below or type your question. I am here to help!',
  },
]

const getReply = (message) => {
  const text = message.toLowerCase().trim()

  const selectedService = services.find(
    (service) => service.toLowerCase() === text
  )

  if (selectedService) {
    return {
      text: serviceResponses[selectedService],
      showContact: false,
    }
  }

  if (/^(hi|hello|hey|hii|helo)\b|good morning|good evening/.test(text)) {
    return {
      text: 'Hello! 👋 Welcome to True Web Software. How can we help you grow your business today?',
      showContact: false,
    }
  }

  if (/need a website|want a website|build a website|website for my business|develop a website|create a website|looking for a website|web development|business website|ecommerce website|e-commerce website|online store/.test(text)) {
    return {
      text: "Absolutely! We can help you build a professional website for your business. We develop responsive, modern and SEO-friendly websites using React, WordPress and other technologies.\n\nTo suggest the right solution, could you tell us what type of website you need? For example, a business website, e-commerce store, portfolio or landing page?",
      showContact: false,
    }
  }

  if (/need an app|need a mobile app|want an app|mobile application|android app|ios app|develop an app|build an app/.test(text)) {
    return {
      text: 'We can help you develop a modern mobile application with a user-friendly interface and scalable functionality.\n\nAre you planning to build an Android app, iOS app or both?',
      showContact: false,
    }
  }

  if (/ai seo|geo|generative engine optimization|ai search visibility|visibility in ai|chatgpt visibility/.test(text)) {
    return {
      text: 'We help businesses improve their visibility across Google and AI-powered search platforms through SEO, GEO strategies, technical optimization and relevant content.\n\nAre you looking to improve an existing website or launch a new SEO strategy?',
      showContact: false,
    }
  }

  if (/need seo|want seo|seo services|search engine optimization|organic traffic|improve google ranking|seo for my website|content marketing/.test(text)) {
    return {
      text: 'We can help improve your website visibility through technical SEO, keyword research, on-page optimization, content strategy and performance improvements.\n\nIs your website already live, or are you planning a new website?',
      showContact: false,
    }
  }

  if (/digital marketing|marketing services|need marketing|want marketing|promote my business|grow my business|online marketing/.test(text)) {
    return {
      text: 'We provide digital marketing solutions including SEO, content marketing, paid advertising and AI-powered marketing strategies to help businesses grow online.\n\nWhich area would you like to focus on first?',
      showContact: false,
    }
  }

  if (/too expensive|too costly|very expensive|high price|high cost|out of my budget|over budget|can't afford|cannot afford|not affordable|costly|expensive|budget issue|budget problem/.test(text)) {
    return {
      text: "We completely understand that budget is an important consideration. Every business has different requirements, so we don't believe in charging for unnecessary features.\n\nWe can discuss your priorities and suggest a solution that fits your budget. Would you like our team to understand your requirements and suggest a suitable approach?",
      showContact: true,
    }
  }

  if (/price|pricing|cost|charges|how much|quotation|quote|estimate|rates|budget|packages|package/.test(text)) {
    return {
      text: "Our pricing depends on your project requirements, features, complexity and timeline. We provide customized quotations rather than unrealistic fixed prices.\n\nShare your project details with our team, and we'll help you understand the suitable solution and estimated cost.",
      showContact: true,
    }
  }

  if (/think about it|let me think|need some time|not sure|maybe later|not now|i will decide|i'll decide|discuss with my team|discuss with family|still deciding|just exploring|just researching|not ready|confused|considering/.test(text)) {
    return {
      text: "Absolutely! There's no pressure to make a decision right away. Choosing the right digital solution takes time.\n\nWhenever you're ready, our team will be happy to discuss your ideas, answer your questions and help you explore the right direction.",
      showContact: true,
    }
  }

  if (/call me|give me a call|phone call|call back|callback|call your team|talk on phone|speak on phone|contact number|phone number|mobile number/.test(text)) {
    return {
      text: 'Certainly! You can call our team directly to discuss your project. We would be happy to understand your requirements and guide you through the next steps.',
      showContact: true,
    }
  }

  if (/meeting|schedule|appointment|book a call|consultation|discuss on call|video call|zoom call|google meet|meet your team/.test(text)) {
    return {
      text: "We'd be happy to arrange a discussion with our team!\n\nShare your preferred date, time and project requirements through WhatsApp or email. Our team will coordinate with you to arrange a suitable meeting.",
      showContact: true,
    }
  }

  if (/whatsapp|whats app|wa\.me/.test(text)) {
    return {
      text: 'Sure! You can connect with our team directly on WhatsApp. Share your requirements and our team will assist you.',
      showContact: true,
    }
  }

  if (/email|mail address|email address/.test(text)) {
    return {
      text: 'You can email our team with your project requirements, questions or business inquiries. We will be happy to assist you.',
      showContact: true,
    }
  }

  if (/contact|talk to team|speak to team|human|real person|representative|sales team/.test(text)) {
    return {
      text: 'Of course! You can connect directly with our team through WhatsApp, phone or email. Choose whichever option is most convenient for you.',
      showContact: true,
    }
  }

  if (/how long|timeline|delivery time|completion time|days to complete|project duration/.test(text)) {
    return {
      text: 'Project timelines depend on the scope, features and complexity. Once we understand your requirements, our team can provide a realistic development timeline and delivery plan.',
      showContact: true,
    }
  }

  if (/technology|technologies|tech stack|react|wordpress|shopify|php|javascript|next\.?js/.test(text)) {
    return {
      text: 'We work with modern technologies including React, Next.js, WordPress, Shopify, PHP and JavaScript. We select the technology that best fits your project requirements, scalability and budget.',
      showContact: false,
    }
  }

  if (/portfolio|previous work|past projects|our work|examples|website examples|projects done/.test(text)) {
    return {
      text: 'We have experience working on business websites, e-commerce platforms, custom web solutions and digital marketing projects. You can explore our portfolio to see our work and capabilities.',
      showContact: true,
    }
  }

  if (/process|how do you work|how it works|steps|workflow/.test(text)) {
    return {
      text: 'Our typical project process includes:\n\n1. Understanding your business requirements.\n2. Planning and selecting the right solution.\n3. Design and development.\n4. Testing and quality checks.\n5. Final delivery and support.\n\nWe keep communication clear throughout the project.',
      showContact: false,
    }
  }

  if (/maintenance|support|after delivery|after launch|updates|technical support/.test(text)) {
    return {
      text: 'Yes! We can assist with website maintenance, technical support, updates, bug fixes and ongoing improvements. The support arrangement depends on your project requirements.',
      showContact: true,
    }
  }

  if (/thank|thanks/.test(text)) {
    return {
      text: "You're welcome! 😊 We're happy to help. Feel free to reach out whenever you need assistance with your project.",
      showContact: false,
    }
  }

  if (/^(bye|goodbye|see you|take care)\b/.test(text)) {
    return {
      text: 'Thank you for visiting True Web Software! We look forward to helping you with your digital growth. Have a great day! 👋',
      showContact: false,
    }
  }

  return {
    text: "Thanks for sharing that with us! I'd be happy to help you explore the right solution.\n\nCould you tell me a little more about what you're looking for? You can also connect directly with our team for personalized assistance.",
    showContact: true,
  }
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState(welcomeMessages)

  const [showServices, setShowServices] = useState(true)
  const [servicesExpanded, setServicesExpanded] = useState(false)

  const messagesEndRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, isTyping, isOpen, servicesExpanded])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const clearPendingReply = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }

    setIsTyping(false)
  }

  const sendMessage = (value, isServiceSelection = false) => {
    const text = value.trim()

    if (!text || isTyping) return

    if (isServiceSelection) {
      setShowServices(false)
      setServicesExpanded(false)
    }

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'user',
        text,
      },
    ])

    setInput('')
    setIsTyping(true)

    timerRef.current = setTimeout(() => {
      const reply = getReply(text)

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: reply.text,
          showContact: reply.showContact,
        },
      ])

      setIsTyping(false)
      timerRef.current = null
    }, 650)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleNewChat = () => {
    clearPendingReply()
    setMessages(welcomeMessages())
    setInput('')
    setShowServices(true)
    setServicesExpanded(false)
  }

  const handleExitChat = () => {
    clearPendingReply()
    setInput('')
    setShowServices(false)
    setServicesExpanded(false)

    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: 'Your chat session has ended. 👋',
      },
      {
        id: Date.now() + 1,
        sender: 'bot',
        text: 'Thank you for contacting True Web Software. Start a new chat whenever you need assistance.',
      },
    ])
  }

  return (
    <div className="fixed bottom-6 right-4 z-[10000] sm:right-6">

      {/* Chat Window - Right Side */}
      {isOpen && (
        <div className="absolute bottom-[76px] right-0 flex h-[min(620px,calc(100dvh-110px))] min-h-[320px] w-[calc(100vw-32px)] max-w-[440px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.22)] sm:rounded-[24px]">

          {/* Header */}
          <div className="relative overflow-hidden bg-[#101B35] px-4 py-4 text-white sm:px-5">
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-2xl" />

            <div className="relative flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20">
                  <Bot size={24} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold tracking-tight sm:text-base">
                    TWS Assistant
                  </h3>

                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <span className="text-[11px] text-slate-300">
                      Online · Ready to help
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNewChat}
                  title="Start a new chat"
                  className="flex h-9 items-center gap-1 rounded-lg border border-white/15 px-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 sm:gap-1.5 sm:px-3"
                >
                  <Plus size={15} />
                  <span>New Chat</span>
                </button>

                <button
                  type="button"
                  onClick={handleExitChat}
                  title="Exit current chat"
                  aria-label="Exit current chat"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-red-500/15 hover:text-red-400"
                >
                  <LogOut size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chatbot"
                  aria-label="Close chatbot"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            <div className="relative mt-3 flex items-center gap-2 text-[11px] text-slate-300">
              <Sparkles size={13} className="text-orange-400" />
              Your digital growth partner
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F8FC] px-3 py-5 sm:px-5">

            {messages.map((message) => {
              const isBot = message.sender === 'bot'

              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${
                    isBot ? 'justify-start' : 'justify-end'
                  }`}
                >
                  {isBot && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#101B35] text-orange-400">
                      <Bot size={17} />
                    </div>
                  )}

                  <div className="flex max-w-[88%] flex-col gap-2">
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isBot
                          ? 'rounded-bl-md border border-slate-100 bg-white text-slate-700 shadow-sm'
                          : 'rounded-br-md bg-[#101B35] text-white'
                      }`}
                    >
                      <p className="whitespace-pre-line">
                        {message.text}
                      </p>
                    </div>

                    {isBot && message.showContact && (
                      <div className="grid grid-cols-1 gap-2 pl-1">
                        <a
                          href={CONTACT.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-2.5 text-xs font-semibold text-green-700 transition hover:bg-green-100"
                        >
                          <MessageCircle size={16} />
                          Chat with us on WhatsApp
                          <ArrowRight size={14} className="ml-auto" />
                        </a>

                        <a
                          href={`tel:${CONTACT.phone}`}
                          className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                        >
                          <Phone size={16} />
                          Call our team
                          <ArrowRight size={14} className="ml-auto" />
                        </a>

                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5 text-xs font-semibold text-orange-700 transition hover:bg-orange-100"
                        >
                          <Mail size={16} />
                          Send us an email
                          <ArrowRight size={14} className="ml-auto" />
                        </a>
                      </div>
                    )}
                  </div>

                  {!isBot && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <User size={17} />
                    </div>
                  )}
                </div>
              )
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#101B35] text-orange-400">
                  <Bot size={17} />
                </div>

                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-100 bg-white px-4 py-4 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Our Services */}
            {showServices && (
              <div className="ml-9 sm:ml-10">
                <button
                  type="button"
                  onClick={() =>
                    setServicesExpanded((prev) => !prev)
                  }
                  aria-expanded={servicesExpanded}
                  className="inline-flex animate-pulse items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-bold text-orange-600 shadow-sm transition hover:bg-orange-100"
                >
                  <Headphones size={18} />
                  {servicesExpanded ? '− Our Services' : '+ Our Services'}
                </button>

                {servicesExpanded && (
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {services.map((service) => (
                      <button
                        key={service}
                        type="button"
                        disabled={isTyping}
                        onClick={() => sendMessage(service, true)}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span>{service}</span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-orange-500"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer */}
          <div className="border-t border-slate-100 bg-white px-3 py-3 sm:px-5 sm:py-4">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 transition focus-within:border-orange-300 focus-within:ring-2 focus-within:ring-orange-100"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isTyping}
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </form>

            <div className="mt-3 flex items-center justify-center">
              <p className="text-[10px] text-slate-400">
                Powered by True Web Software
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-[0_8px_30px_rgba(249,115,22,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_12px_35px_rgba(249,115,22,0.45)]"
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}

        {!isOpen && (
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
        )}
      </button>
    </div>
  )
}
