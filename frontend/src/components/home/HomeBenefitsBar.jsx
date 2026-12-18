import { Truck, RefreshCw, BadgeCheck, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Truck,
    title: "FREE SHIPPING",
    detail: "On orders above Rs. 7,999"
  },
  {
    icon: RefreshCw,
    title: "EASY RETURNS",
    detail: "15-Day Return Policy"
  },
  {
    icon: BadgeCheck,
    title: "100% AUTHENTIC",
    detail: "Inspired by Lucknowi craftsmanship"
  },
  {
    icon: Sparkles,
    title: "PREMIUM COLLECTION",
    detail: "Thoughtfully curated ethnic wear"
  }
]

const socials = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    color: "#E4405F",
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    color: "#1877F2",
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z"/></svg>'
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/",
    color: "#FF0000",
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.6 15.5v-7l6 3.5z"/></svg>'
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/919217873328",
    color: "#25D366",
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 8.2c.4-.7.8-.6 1.1-.6l.8 1.8-.8 1c.7 1.5 1.8 2.5 3.3 3.2l.9-.9 1.8.8"/></svg>'
  }
]

export default function HomeBenefitsBar() {
  return (
    <section className="w-full border-y border-[#E7DED3] bg-[#F7F4F0] px-5 py-9 md:px-8 lg:py-12">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-[1fr_1fr_1fr_1fr_1.15fr] lg:items-center lg:gap-7">
        {benefits.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-start gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#02142E] text-[#F7DCD5] sm:h-14 sm:w-14">
              <Icon size={25} strokeWidth={1.6} />
            </div>
            <div className="min-w-0">
              <h3 className="border-b border-[#D8C8B7] pb-2 text-[10px] font-semibold tracking-[0.12em] text-[#02142E] sm:text-xs">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#665D56] sm:text-sm">{detail}</p>
            </div>
          </div>
        ))}

        <div className="col-span-2 text-center lg:col-span-1">
          <p className="text-xs font-medium text-[#02142E] sm:text-sm">
            Show us some love <span className="text-[#E11D48]">♥</span> on social media
          </p>
          <div className="mt-4 flex justify-center gap-3">
            {socials.map(social => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ color: social.color }}
              >
                <span className="h-5 w-5" dangerouslySetInnerHTML={{ __html: social.svg }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

