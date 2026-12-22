import { Play } from "lucide-react"

const reels = [
  {
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85",
    title: "The art of Chikankari"
  },
  {
    image: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf5d?w=700&q=85",
    title: "Elegance in every drape"
  },
  {
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=700&q=85",
    title: "Made for celebrations"
  },
  {
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&q=85",
    title: "A closer look at details"
  }
]

export default function ReelsSection() {
  return (
    <section className="bg-[#F1E5DF] px-4 py-14 sm:px-7 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1450px]">
        <div className="mb-8 text-center">
          <p className="mb-3 text-[9px] font-semibold tracking-[0.3em] text-[#A47C50]">
            FROM OUR WORLD
          </p>
          <h2 className="font-display text-4xl text-[#172640] sm:text-5xl">
            The Libaas Edit
          </h2>
          <p className="mt-3 text-xs text-[#76635B] sm:text-sm">
            A little inspiration, a lot of timeless elegance.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {reels.map((reel, index) => (
            <div key={index} className="group relative aspect-[3/4] overflow-hidden bg-[#E5D5CC]">
              <img
                src={reel.image}
                alt={reel.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
              <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white">
                <Play size={14} fill="white" />
              </div>
              <p className="absolute bottom-4 left-4 right-4 text-xs font-medium tracking-wide text-white sm:text-sm">
                {reel.title}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="border border-[#172640] px-6 py-3 text-[9px] font-semibold tracking-[0.2em] text-[#172640] transition hover:bg-[#172640] hover:text-white"
          >
            FOLLOW OUR JOURNEY
          </a>
        </div>
      </div>
    </section>
  )
}
