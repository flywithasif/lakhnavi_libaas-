import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Heart,
  Sparkles,
  Palette,
  Camera,
  ShoppingBag,
  Headset,
  Mail,
  Send,
  Users,
} from "lucide-react"

const opportunities = [
  {
    icon: Palette,
    title: "Fashion & Design",
    text: "Creative minds interested in ethnic fashion, styling, visual direction and design.",
  },
  {
    icon: Camera,
    title: "Creative & Content",
    text: "Photography, social media, storytelling and visual content creation.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Operations",
    text: "People who enjoy online retail, product management and business operations.",
  },
  {
    icon: Headset,
    title: "Customer Experience",
    text: "Friendly communicators who enjoy helping customers and building relationships.",
  },
]

const values = [
  {
    number: "01",
    title: "Creativity",
    text: "We appreciate fresh perspectives, thoughtful ideas and creative expression.",
  },
  {
    number: "02",
    title: "Collaboration",
    text: "We value teamwork, open communication and learning from one another.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    text: "We believe small details make a meaningful difference in the customer experience.",
  },
]

export default function Careers() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">

      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[660px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1900&q=90"
            alt="Fashion and creative team inspiration"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/25" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#D9BD91] hover:text-white"
          >
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <p className="mt-20 text-[10px] font-semibold tracking-[0.4em] text-[#D9BD91]">
            CAREERS AT LAKHNAVI LIBAAS
          </p>

          <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Build something
            <br />
            <span className="italic text-[#D9BD91]">
              beautiful with us.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            We believe in creativity, thoughtful design and the people
            behind every great idea. Explore the possibilities of being
            part of the Lakhnavi Libaas journey.
          </p>

          <a
            href="#opportunities"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/70 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            EXPLORE CAREER AREAS <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              MORE THAN A WORKPLACE
            </p>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Bring your ideas.
              <span className="italic text-[#A17D4F]">
                {" "}Make an impact.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              Lakhnavi Libaas celebrates the beauty of Indian ethnic
              fashion and the artistry of traditional design. Our
              journey is shaped by creativity, customer experience
              and a passion for thoughtful fashion.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              We welcome individuals who are passionate about fashion,
              digital commerce, creativity and building meaningful
              customer experiences.
            </p>

            <a
              href="mailto:support@lakhnavilibaas.com?subject=Career%20Enquiry%20-%20Lakhnavi%20Libaas"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              CONNECT WITH OUR TEAM <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=90"
              alt="Fashion creative direction"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                Ideas become journeys.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                GROW WITH US
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
              WHAT WE VALUE
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              The principles that guide us.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/65">
              We believe good work begins with curiosity, respect
              and a willingness to grow.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.number}
                className="border-t border-white/20 pt-8"
              >
                <span className="text-xs tracking-widest text-[#D9BD91]">
                  {item.number}
                </span>
                <h3 className="mt-7 font-display text-3xl">
                  {item.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/65">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER AREAS */}
      <section id="opportunities" className="bg-white px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              FIND YOUR SPACE
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              Where could you make a difference?
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              We are interested in connecting with talented people
              across different areas of our business.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {opportunities.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="group border border-[#E8DFD3] p-8 transition duration-300 hover:border-[#A17D4F] sm:p-10"
                >
                  <div className="flex items-start justify-between gap-5">
                    <Icon
                      size={28}
                      strokeWidth={1.3}
                      className="text-[#A17D4F]"
                    />
                    <ArrowUpRight
                      size={19}
                      className="text-[#A17D4F] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="mt-8 font-display text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#71685F]">
                    {item.text}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* APPLICATION */}
      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3 text-[#A17D4F]">
              <BriefcaseBusiness size={19} />
              <p className="text-[10px] font-semibold tracking-[0.35em]">
                LET'S CONNECT
              </p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Your next chapter
              <span className="italic text-[#A17D4F]">
                {" "}could begin here.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71685F]">
              Interested in working with us? Send your resume and
              a short introduction about yourself. Tell us about
              your interests, experience and the kind of work
              you would love to do.
            </p>

            <div className="mt-8 flex items-start gap-4">
              <Mail size={20} className="mt-1 shrink-0 text-[#A17D4F]" />
              <div>
                <p className="text-xs font-semibold tracking-wider">
                  CAREER ENQUIRIES
                </p>
                <a
                  href="mailto:support@lakhnavilibaas.com?subject=Career%20Application"
                  className="mt-2 block text-sm text-[#8D6B42] hover:underline"
                >
                  support@lakhnavilibaas.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#EEE7DD] p-8 sm:p-12">
            <Sparkles size={27} className="text-[#A17D4F]" strokeWidth={1.3} />

            <h3 className="mt-7 font-display text-3xl">
              Introduce yourself.
            </h3>

            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              Email us your updated resume along with your preferred
              role, relevant experience, portfolio or work samples.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#D3C4B1] pt-7">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A17D4F]">
                WHAT TO INCLUDE
              </p>
              <div className="flex items-center gap-3 text-sm text-[#514A43]">
                <span className="text-[#A17D4F]">01</span>
                Updated CV / Resume
              </div>
              <div className="flex items-center gap-3 text-sm text-[#514A43]">
                <span className="text-[#A17D4F]">02</span>
                Preferred role or department
              </div>
              <div className="flex items-center gap-3 text-sm text-[#514A43]">
                <span className="text-[#A17D4F]">03</span>
                Portfolio or work samples, if available
              </div>
            </div>

            <a
              href="mailto:support@lakhnavilibaas.com?subject=Career%20Application%20-%20Lakhnavi%20Libaas&body=Hello%20Lakhnavi%20Libaas%20Team%2C%0A%0AI%20am%20interested%20in%20career%20opportunities%20with%20your%20brand.%0A%0APreferred%20Role%3A%0AExperience%3A%0APortfolio%3A%0A%0AI%20have%20attached%20my%20resume.%0A%0ARegards%2C"
              className="mt-9 inline-flex w-full items-center justify-center gap-3 bg-[#071A32] px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-white transition hover:bg-[#A17D4F]"
            >
              <Send size={15} />
              SEND YOUR APPLICATION
              <ArrowUpRight size={15} />
            </a>

            <p className="mt-4 text-center text-[10px] leading-5 text-[#71685F]">
              Please attach your resume manually in your email.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <Users
          size={29}
          strokeWidth={1.3}
          className="mx-auto text-[#D9BD91]"
        />

        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          THE LAKHNAVI LIBAAS JOURNEY
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Great things begin with great people.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Have a passion for fashion, creativity or customer experience?
          We would love to hear from you.
        </p>

        <a
          href="mailto:support@lakhnavilibaas.com?subject=Career%20Enquiry"
          className="mt-9 inline-flex items-center gap-3 bg-[#D9BD91] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#071A32] transition hover:bg-white"
        >
          GET IN TOUCH <ArrowUpRight size={15} />
        </a>
      </section>
    </main>
  )
}
