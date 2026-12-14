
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
} from 'lucide-react'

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
    'We build modern, responsive and SEO-friendly websites using React, WordPress and other technologies, designed to improve your online presence and generate leads.',

  'Mobile App Development':
    'We develop user-friendly mobile applications with modern interfaces, reliable functionality and scalable architecture for your business.',

  'AI Marketing Solutions':
    'Our AI-powered marketing solutions help automate workflows, improve lead generation and make your marketing campaigns more effective.',

  'SEO & Content Marketing':
    'We improve organic search visibility through technical SEO, keyword research, content optimization, on-page SEO and strategic content marketing.',

  'Paid Advertising':
    'We create and manage performance-focused advertising campaigns across Google Ads and social platforms to help businesses reach potential customers.',
}

const getWelcomeMessages = () => [
  {
    id: Date.now(),
    sender: 'bot',
    text: 'Hi there! 👋 Welcome to True Web Software.',
  },
  {
    id: Date.now() + 1,
    sender: 'bot',
    text: 'What are you looking for today? Select a service below or type your question.',
  },
]

const getReply = (message) => {
  const text = message.toLowerCase().trim()

  const selectedService = services.find(
    (service) => service.toLowerCase() === text
  )

  if (selectedService) {
    return serviceResponses[selectedService]
  }

  if (/hello|hi|hey|hii|good morning|good evening/.test(text)) {
    return 'Hello! Welcome to True Web Software. How can we help you grow your business today?'
  }

  if (/price|pricing|cost|charges|budget|quote/.test(text)) {
    return 'Our pricing depends on your project requirements, features and timeline. Share your requirements with us and our team will help you with a suitable quotation.'
  }

  if (/contact|call|email|whatsapp|talk|meeting/.test(text)) {
    return 'You can connect with our team directly on WhatsApp or email us at hello@True Web Software.com. We will be happy to discuss your project.'
  }

  if (/thank|thanks/.test(text)) {
    return "You're welcome! Let us know if you need any help with your project."
  }

  return 'Thanks for sharing your requirements! Our team can help you with this. Please tell us a little more about your project, or contact us directly for a detailed discussion.'
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [messages, setMessages] = useState(getWelcomeMessages)

  const messagesEndRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, isTyping, isOpen])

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

  const sendMessage = (value) => {
    const text = value.trim()

    if (!text || isTyping) return

    const service = services.find(
      (item) => item.toLowerCase() === text.toLowerCase()
    )

    if (service) {
      setSelectedService(service)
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
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: getReply(text),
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

  // Start a completely new conversation
  const handleNewChat = () => {
    clearPendingReply()
    setMessages(getWelcomeMessages())
    setSelectedService(null)
    setInput('')
  }

  // End the current conversation without hiding the popup
  const handleExitChat = () => {
    clearPendingReply()
    setInput('')
    setSelectedService(null)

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
    <div className="fixed bottom-24 right-4 z-[10000] sm:right-6">

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-[76px] right-0 flex h-[min(620px,calc(100dvh-230px))] min-h-[380px] w-[calc(100vw-32px)] max-w-[440px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.22)] sm:rounded-[24px]">

          {/* Header */}
          <div className="relative overflow-hidden bg-[#101B35] px-4 py-4 text-white sm:px-5">
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-2xl" />

            <div className="relative flex items-center justify-between gap-2">

              {/* Brand */}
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

              {/* New Chat & Exit */}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNewChat}
                  title="Start a new chat"
                  disabled={isTyping}
                  className="flex h-9 items-center gap-1 rounded-lg border border-white/15 px-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-3"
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

                  <div
                    className={`max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isBot
                        ? 'rounded-bl-md border border-slate-100 bg-white text-slate-700 shadow-sm'
                        : 'rounded-br-md bg-[#101B35] text-white'
                    }`}
                  >
                    {message.text}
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

            {/* Service Options */}
            {!selectedService && (
              <div className="ml-9 sm:ml-10">
                <div className="mb-2 flex items-center gap-2">
                  <Headphones size={14} className="text-orange-500" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Explore our services
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {services.map((service) => (
                    <button
                      key={service}
                      type="button"
                      disabled={isTyping}
                      onClick={() => sendMessage(service)}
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
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer & Input */}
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
