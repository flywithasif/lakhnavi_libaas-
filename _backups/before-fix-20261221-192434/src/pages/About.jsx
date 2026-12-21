import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, MoveUpRight } from "lucide-react";

export default function About() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#10213A]">

      {/* Editorial hero */}
      <section className="relative min-h-[650px] bg-[#071A32] text-[#F8F5EF] lg:min-h-[760px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=90"
            alt="Indian couture editorial"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A32]/70 via-transparent to-[#071A32]/10" />
        </div>

        <div className="relative mx-auto flex min-h-[650px] max-w-[1500px] flex-col justify-center px-6 py-24 sm:px-12 lg:min-h-[760px] lg:px-24">
          <p className="mb-8 text-[10px] font-medium uppercase tracking-[5px] text-[#D9BD91]">
            The House of Lakhnavi Libaas
          </p>

          <h1 className="max-w-4xl font-serif text-6xl font-normal leading-[0.98] tracking-[-2px] sm:text-7xl lg:text-[112px]">
            Elegance is
            <br />
            <span className="italic text-[#D9BD91]">an art.</span>
            <br />
            We wear it.
          </h1>

          <div className="mt-10 flex max-w-xl flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-sm leading-8 text-white/75 sm:text-base">
              A contemporary expression of Indian elegance, inspired by the
              delicate artistry and timeless charm of Lucknowi fashion.
            </p>
            <Link
              to="/shop"
              className="group inline-flex w-fit items-center gap-4 border-b border-[#D9BD91] pb-3 text-[10px] uppercase tracking-[3px] text-[#D9BD91] transition hover:gap-7"
            >
              Discover the collection
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="absolute bottom-8 right-8 hidden text-right lg:block">
            <span className="block font-serif text-4xl italic text-[#D9BD91]">01</span>
            <span className="text-[9px] uppercase tracking-[3px] text-white/60">Our story</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-24 sm:px-12 lg:px-24 lg:py-36">
        <div className="mx-auto grid max-w-[1250px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[4px] text-[#A17D4F]">
              A note on who we are
            </p>
            <h2 className="font-serif text-5xl font-normal leading-[1.08] sm:text-6xl lg:text-[72px]">
              Rooted in
              <br />
              <span className="italic text-[#A17D4F]">tradition.</span>
              <br />
              Made for today.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="font-serif text-2xl leading-[1.65] text-[#26364B] sm:text-3xl">
              Lakhnavi Libaas is a celebration of the quiet beauty of Indian
              dressing — where detail matters, craftsmanship inspires and
              elegance never needs to announce itself.
            </p>
            <p className="mt-8 max-w-xl text-sm leading-8 text-[#6D6A64]">
              Our point of view brings together the grace of traditional
              silhouettes and a more considered, contemporary wardrobe.
              From Chikankari-inspired pieces to occasion-ready Indian wear,
              we believe in clothing that feels as special as the moment.
            </p>
          </div>
        </div>
      </section>

      {/* Image story */}
      <section className="px-4 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden md:col-span-7 md:min-h-[680px]">
            <img
              src="https://images.unsplash.com/photo-1583391733956-6c78276477e8?auto=format&fit=crop&w=1400&q=90"
              alt="Indian fashion and textile details"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex min-h-[420px] flex-col justify-between bg-[#EAE3D7] p-8 sm:p-12 md:col-span-5 md:min-h-[680px] lg:p-16">
            <p className="text-[10px] uppercase tracking-[4px] text-[#9A774D]">
              The details make the difference
            </p>
            <div>
              <span className="mb-5 block font-serif text-5xl italic text-[#A17D4F]">The craft</span>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                Beauty lives in the smallest details.
              </h3>
              <p className="mt-7 text-sm leading-8 text-[#68645D]">
                Lucknow's Chikankari is admired for its delicate needlework,
                floral motifs and intricate stitches. It is this world of
                texture, patience and understated beauty that inspires our
                aesthetic.
              </p>
              <a
                href="https://www.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/lucknow/art-and-craft.html"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] uppercase tracking-[2px]"
              >
                Discover the craft
                <ArrowUpRight size={15} />
              </a>
            </div>
            <span className="text-[9px] uppercase tracking-[3px] text-[#8A8174]">
              Inspired by Lucknowi artistry
            </span>
          </div>
        </div>
      </section>

      {/* Founder story */}
      <section className="bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:px-24 lg:py-36">
        <div className="mx-auto grid max-w-[1250px] gap-16 lg:grid-cols-2 lg:items-center lg:gap-28">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-28 w-28 border border-[#B99A6C]/50" />
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
              alt="Editorial portrait"
              className="relative aspect-[4/5] w-full max-w-[490px] object-cover object-center grayscale-[20%]"
            />
            <p className="mt-5 text-[9px] uppercase tracking-[3px] text-white/45">
              A vision that began in 2025
            </p>
          </div>

          <div>
            <p className="mb-7 text-[10px] uppercase tracking-[4px] text-[#D9BD91]">
              The people behind the label
            </p>
            <h2 className="font-serif text-5xl leading-[1.1] sm:text-6xl lg:text-[76px]">
              A vision,
              <br />
              <span className="italic text-[#D9BD91]">a beginning.</span>
            </h2>

            <div className="my-10 h-px w-20 bg-[#B99A6C]" />

            <p className="font-serif text-2xl leading-relaxed text-white/90">
              Every meaningful label begins with an idea and the courage to
              give it a form.
            </p>

            <p className="mt-7 text-sm leading-8 text-white/60">
              In January 2025, Versha Sehrawat began the journey of Lakhnavi
              Libaas with a vision to bring her perspective on Indian
              elegance to life. As Co-founder, her role is part of the
              foundation on which the label continues to grow.
            </p>

            <div className="mt-12 border-t border-white/15 pt-7">
              <p className="font-serif text-3xl">Versha Sehrawat</p>
              <p className="mt-2 text-[10px] uppercase tracking-[3px] text-[#D9BD91]">
                Co-founder · Lakhnavi Libaas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-24 sm:px-12 lg:px-24 lg:py-36">
        <div className="mx-auto max-w-[1250px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-6 text-[10px] uppercase tracking-[4px] text-[#A17D4F]">
              What guides us
            </p>
            <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
              A little less ordinary.
              <br />
              <span className="italic text-[#A17D4F]">A lot more personal.</span>
            </h2>
          </div>

          <div className="mt-20 grid gap-12 border-t border-[#D8D0C3] pt-10 md:grid-cols-3 md:gap-10">
            <div>
              <span className="font-serif text-4xl italic text-[#B99A6C]">01</span>
              <h3 className="mt-6 font-serif text-3xl">Timeless appeal</h3>
              <p className="mt-4 text-sm leading-7 text-[#777168]">
                Styles that move beyond a passing trend and find a place in
                your wardrobe for years to come.
              </p>
            </div>
            <div>
              <span className="font-serif text-4xl italic text-[#B99A6C]">02</span>
              <h3 className="mt-6 font-serif text-3xl">Thoughtful detail</h3>
              <p className="mt-4 text-sm leading-7 text-[#777168]">
                A considered eye for colour, silhouette, texture and the
                details that make an outfit memorable.
              </p>
            </div>
            <div>
              <span className="font-serif text-4xl italic text-[#B99A6C]">03</span>
              <h3 className="mt-6 font-serif text-3xl">Indian elegance</h3>
              <p className="mt-4 text-sm leading-7 text-[#777168]">
                Celebrating the richness of Indian dressing through a
                contemporary and graceful lens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-[#E9E1D5] px-6 py-28 text-center sm:px-12 lg:py-36">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C7B99F]/50" />
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C7B99F]/40" />
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-7 text-[10px] uppercase tracking-[4px] text-[#94764F]">
            Your story, our inspiration
          </p>
          <h2 className="font-serif text-5xl leading-[1.1] sm:text-7xl">
            Find the piece
            <br />
            that feels like <span className="italic text-[#9C794D]">you.</span>
          </h2>
          <Link
            to="/shop"
            className="mt-10 inline-flex items-center gap-5 bg-[#071A32] px-9 py-5 text-[10px] uppercase tracking-[3px] text-white transition hover:bg-[#A17D4F]"
          >
            Explore Lakhnavi Libaas
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </main>
  );
}
