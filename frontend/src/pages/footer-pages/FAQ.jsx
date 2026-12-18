import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowUpRight, Plus, Minus, MessageCircle, Mail, Phone } from "lucide-react"

const faqGroups = [
  {
    name: "ORDERS & PURCHASES",
    questions: [
      {
        q: "How can I place an order?",
        a: "Browse our collections, select your preferred product, choose the available size and add it to your bag. Proceed to checkout and follow the instructions to complete your order."
      },
      {
        q: "Can I place an order without creating an account?",
        a: "Available checkout options will be displayed during the purchase process. Follow the options shown on the website to complete your order."
      },
      {
        q: "Will I receive an order confirmation?",
        a: "Order confirmation and relevant updates will be shared using the contact details provided during checkout."
      },
      {
        q: "Can I modify my order after placing it?",
        a: "Please contact our customer care team as soon as possible. Any modification will depend on the order's processing and dispatch status."
      }
    ]
  },
  {
    name: "PAYMENTS & SECURITY",
    questions: [
      {
        q: "Which payment methods are available?",
        a: "Available payment methods are displayed at checkout and may include UPI, debit and credit cards, net banking and Cash on Delivery, subject to eligibility."
      },
      {
        q: "Is Cash on Delivery available?",
        a: "Cash on Delivery availability depends on the delivery PIN code and order eligibility. The available option will be shown during checkout."
      },
      {
        q: "Is it safe to make an online payment?",
        a: "Please complete payments only through the checkout process on our official website. Never share your OTP, PIN or banking password with anyone."
      }
    ]
  },
  {
    name: "SHIPPING & DELIVERY",
    questions: [
      {
        q: "Do you deliver across India?",
        a: "We aim to offer delivery across India. Serviceability depends on your delivery PIN code and will be confirmed during checkout."
      },
      {
        q: "How can I track my order?",
        a: "Check the order and shipment updates shared with your registered contact details. If you need assistance, contact our customer care team with your order number."
      },
      {
        q: "What if my order is delayed?",
        a: "Please contact our customer care team with your order number. We will help you with the available shipment information."
      }
    ]
  },
  {
    name: "RETURNS & CANCELLATIONS",
    questions: [
      {
        q: "Can I return a product?",
        a: "Return eligibility is subject to the applicable order and product policy. Please contact customer care with your order number and details before sending an item back."
      },
      {
        q: "What should I do if I receive a damaged or incorrect item?",
        a: "Contact us promptly with your order number and clear photographs of the item received. Our team will review the concern and guide you through the next steps."
      },
      {
        q: "How do I request an order cancellation?",
        a: "Contact customer care as early as possible. Cancellation depends on the processing and dispatch status of your order."
      },
      {
        q: "When will I receive my refund?",
        a: "If a refund is approved, the applicable refund method and processing details will be communicated to you."
      }
    ]
  },
  {
    name: "PRODUCTS & CARE",
    questions: [
      {
        q: "How do I choose the right size?",
        a: "Refer to the measurements and fit information on the relevant product page. If you need further assistance, our customer care team can help."
      },
      {
        q: "How should I care for my outfit?",
        a: "Always follow the care instructions provided on the product page or garment label. Care requirements can vary depending on the fabric and detailing."
      },
      {
        q: "Are product colours exactly as shown in photographs?",
        a: "We make efforts to represent products accurately. Actual colours may vary slightly depending on lighting, photography and individual screen settings."
      }
    ]
  }
]

export default function FAQ() {
  const [activeGroup, setActiveGroup] = useState("ORDERS & PURCHASES")
  const [openQuestion, setOpenQuestion] = useState("How can I place an order?")

  const currentGroup = faqGroups.find(group => group.name === activeGroup)

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">

      {/* Editorial heading */}
      <section className="border-b border-[#DED4C7]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24">
          <Link to="/" className="inline-flex items-center gap-2 text-[11px] tracking-wider text-[#857667] transition hover:text-[#A17D4F]">
            <ArrowLeft size={14} /> BACK TO HOME
          </Link>

          <div className="mt-16 grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-end">
            <div>
              <p className="text-[10px] tracking-[0.35em] text-[#A17D4F]">A LITTLE HELP, WITH CARE</p>
              <h1 className="mt-6 font-display text-6xl leading-[1.04] tracking-tight sm:text-8xl">
                Frequently<br />
                <span className="italic text-[#A17D4F]">Asked Questions.</span>
              </h1>
            </div>
            <div className="max-w-sm md:justify-self-end">
              <div className="mb-6 h-px w-16 bg-[#A17D4F]" />
              <p className="text-sm leading-8 text-[#746B62]">
                Everything you may wish to know before, during and after discovering Lakhnavi Libaas.
              </p>
              <p className="mt-5 text-[10px] tracking-[0.2em] text-[#A17D4F]">PERSONAL SERVICE. THOUGHTFUL DETAILS.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ content */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[280px_1fr] lg:gap-24">

          <aside>
            <p className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-[#A17D4F]">EXPLORE BY TOPIC</p>
            <nav className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:gap-0 lg:overflow-visible">
              {faqGroups.map((group, index) => (
                <button
                  key={group.name}
                  onClick={() => {
                    setActiveGroup(group.name)
                    setOpenQuestion(null)
                  }}
                  className={`flex shrink-0 items-center justify-between border-b px-1 py-5 text-left text-[11px] tracking-[0.12em] transition lg:w-full ${
                    activeGroup === group.name
                      ? "border-[#A17D4F] text-[#071A32]"
                      : "border-[#E3DACE] text-[#918579] hover:text-[#071A32]"
                  }`}
                >
                  <span>{group.name}</span>
                  <span className="ml-4 hidden text-[10px] text-[#B39A7A] lg:block">0{index + 1}</span>
                </button>
              ))}
            </nav>

            <div className="mt-12 hidden border-t border-[#DED4C7] pt-7 lg:block">
              <p className="font-display text-2xl">Still need help?</p>
              <p className="mt-3 text-xs leading-6 text-[#81766D]">
                Our customer care team will be happy to assist.
              </p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#A17D4F] hover:text-[#071A32]">
                CONTACT OUR TEAM <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>

          <div>
            <div className="mb-8 flex items-end justify-between border-b border-[#DED4C7] pb-6">
              <div>
                <p className="text-[9px] tracking-[0.3em] text-[#A17D4F]">HELP & INFORMATION</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">{currentGroup.name}</h2>
              </div>
              <p className="text-[10px] tracking-widest text-[#998C7E]">{currentGroup.questions.length} QUESTIONS</p>
            </div>

            <div>
              {currentGroup.questions.map((item, index) => {
                const isOpen = openQuestion === item.q
                return (
                  <div key={item.q} className="border-b border-[#DED4C7]">
                    <button
                      onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-7 text-left sm:py-8"
                    >
                      <span className="flex items-start gap-5">
                        <span className="mt-1 text-[10px] tracking-widest text-[#B49A78]">0{index + 1}</span>
                        <span className={`font-display text-xl leading-snug sm:text-2xl ${isOpen ? "text-[#A17D4F]" : "text-[#071A32]"}`}>
                          {item.q}
                        </span>
                      </span>
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${isOpen ? "border-[#A17D4F] text-[#A17D4F]" : "border-[#D9CDBE] text-[#8B7D6D]"}`}>
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>

                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] pb-0 opacity-0"}`}>
                      <div className="overflow-hidden pl-10 sm:pl-12">
                        <p className="max-w-2xl text-sm leading-8 text-[#766D64]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Personal assistance */}
      <section className="bg-[#071A32] px-5 py-20 text-[#F8F5EF] sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#D9BD91]">HERE WHEN YOU NEED US</p>
            <h2 className="mt-6 max-w-lg font-display text-4xl leading-tight sm:text-6xl">
              A more personal kind of assistance.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-8 text-white/60">
              For questions about an order, a product or anything else, speak with our customer care team.
            </p>
          </div>

          <div className="border-t border-white/20 md:border-l md:border-t-0 md:pl-12 md:pt-2">
            <a href="https://wa.me/919217873328" target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#D9BD91]">
              <span className="flex items-center gap-4"><MessageCircle size={19} strokeWidth={1.3} /><span><span className="block text-sm">WhatsApp</span><span className="mt-1 block text-xs text-white/45">+91 92178 73328</span></span></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="tel:+919217873328" className="flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#D9BD91]">
              <span className="flex items-center gap-4"><Phone size={19} strokeWidth={1.3} /><span><span className="block text-sm">Call our team</span><span className="mt-1 block text-xs text-white/45">10:30 AM – 6:30 PM IST</span></span></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="mailto:support@lakhnavilibaas.com" className="flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#D9BD91]">
              <span className="flex items-center gap-4"><Mail size={19} strokeWidth={1.3} /><span><span className="block text-sm">Write to us</span><span className="mt-1 block text-xs text-white/45">support@lakhnavilibaas.com</span></span></span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <div className="bg-[#F8F5EF] px-5 py-8 text-center">
        <Link to="/shop" className="text-[10px] tracking-[0.2em] text-[#8B735D] transition hover:text-[#071A32]">
          RETURN TO THE COLLECTION <ArrowUpRight size={13} className="ml-1 inline" />
        </Link>
      </div>
    </main>
  )
}
