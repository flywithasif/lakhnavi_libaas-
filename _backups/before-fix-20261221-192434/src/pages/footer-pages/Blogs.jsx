import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, Search, X, Clock3, BookOpen } from "lucide-react"

const articles = [
  {
    id: 1,
    category: "CRAFTSMANSHIP",
    title: "The Timeless Beauty of Lucknowi Chikankari",
    excerpt: "Discover the delicate artistry and intricate details that make Chikankari a treasured expression of Indian craftsmanship.",
    date: "EDITOR'S JOURNAL",
    read: "5 MIN READ",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=85",
    body: [
      "Some forms of craftsmanship never go out of style. Chikankari is one of them — an embroidery tradition admired for its delicate details, graceful patterns and understated elegance.",
      "Its beauty lies in the details. Fine stitches, thoughtfully arranged motifs and the character of the fabric come together to create a look that feels both timeless and contemporary.",
      "Whether styled for a celebration or an everyday occasion, Chikankari brings a quiet elegance to Indian dressing."
    ]
  },
  {
    id: 2,
    category: "STYLE GUIDE",
    title: "The Art of Dressing Elegantly for Every Occasion",
    excerpt: "A thoughtful guide to choosing silhouettes, colours and details for celebrations, gatherings and everyday moments.",
    date: "STYLE NOTES",
    read: "4 MIN READ",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1200&q=85",
    body: [
      "Elegant dressing is not about wearing more. It is about choosing pieces that feel right for the occasion and expressing your personal style with confidence.",
      "For daytime gatherings, consider softer colours and lighter styling. For evening celebrations, richer tones and statement accessories can create a more distinctive look.",
      "The best outfit is always one that lets you feel comfortable, confident and entirely yourself."
    ]
  },
  {
    id: 3,
    category: "FASHION",
    title: "The Grace of Indian Ethnic Wear",
    excerpt: "Explore the enduring appeal of Indian silhouettes and the charm of dressing rooted in tradition.",
    date: "FASHION STORIES",
    read: "4 MIN READ",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e4?w=1200&q=85",
    body: [
      "Indian ethnic wear carries a beautiful balance of tradition, colour and individuality. Its silhouettes have evolved while retaining the details that make them special.",
      "From graceful Anarkalis to elegant sarees and beautifully detailed suits, every silhouette offers a different way to celebrate personal style.",
      "Choose pieces that complement the occasion and make you feel naturally confident."
    ]
  },
  {
    id: 4,
    category: "STYLE GUIDE",
    title: "How to Style Your Ethnic Wardrobe",
    excerpt: "Simple styling ideas to create versatile looks with pieces you already love.",
    date: "STYLE NOTES",
    read: "3 MIN READ",
    image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93c0?w=1200&q=85",
    body: [
      "A versatile ethnic wardrobe starts with pieces that can be styled in more than one way.",
      "Experiment with dupatta drapes, jewellery, footwear and complementary colours. Small styling changes can give a familiar outfit a completely different personality.",
      "Keep the balance between your outfit and accessories. Let one detail take the spotlight."
    ]
  },
  {
    id: 5,
    category: "HERITAGE",
    title: "A Celebration of Indian Textile Traditions",
    excerpt: "A closer look at the cultural inspiration behind India's rich textile and clothing heritage.",
    date: "CULTURE & HERITAGE",
    read: "6 MIN READ",
    image: "https://images.unsplash.com/photo-1603217192097-13c306522271?w=1200&q=85",
    body: [
      "India's textile traditions tell stories through colours, patterns, techniques and generations of creative expression.",
      "Regional crafts have their own identity, shaped by local culture, artistic influences and the hands that bring every detail to life.",
      "Celebrating these traditions means appreciating the creativity and skill behind the clothes we wear."
    ]
  },
  {
    id: 6,
    category: "FASHION",
    title: "Building a Wardrobe That Feels Like You",
    excerpt: "Create a considered collection of timeless ethnic pieces that reflect your personality.",
    date: "THE EDIT",
    read: "4 MIN READ",
    image: "https://images.unsplash.com/photo-1610189012906-4c5a0d9b8c1a?w=1200&q=85",
    body: [
      "A meaningful wardrobe is built over time. Instead of following every trend, focus on pieces that suit your lifestyle and personal preferences.",
      "Think about versatility, comfort, colours you enjoy wearing and silhouettes that make you feel confident.",
      "When every piece feels like you, getting dressed becomes a more personal and enjoyable experience."
    ]
  }
]

const categories = ["ALL STORIES", "CRAFTSMANSHIP", "FASHION", "STYLE GUIDE", "HERITAGE"]

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState("ALL STORIES")
  const [search, setSearch] = useState("")
  const [selectedArticle, setSelectedArticle] = useState(null)

  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const matchesCategory = activeCategory === "ALL STORIES" || article.category === activeCategory
      const term = search.trim().toLowerCase()
      const matchesSearch = !term || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  if (selectedArticle) {
    return (
      <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
          <button onClick={() => setSelectedArticle(null)} className="mb-10 inline-flex items-center gap-2 text-xs tracking-widest text-[#8A735D] hover:text-[#071A32]">
            <ArrowLeft size={16} /> BACK TO JOURNAL
          </button>
          <img src={selectedArticle.image} alt={selectedArticle.title} className="h-[300px] w-full object-cover sm:h-[480px]" />
          <div className="mx-auto max-w-2xl py-10">
            <p className="text-[10px] font-semibold tracking-[0.25em] text-[#A17D4F]">{selectedArticle.category} · {selectedArticle.read}</p>
            <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">{selectedArticle.title}</h1>
            <p className="mt-5 text-base leading-8 text-[#81766D]">{selectedArticle.excerpt}</p>
            <div className="my-8 h-px bg-[#DFD4C7]" />
            <div className="space-y-6 text-[15px] leading-8 text-[#514943]">
              {selectedArticle.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <div className="mt-12 border-t border-[#DFD4C7] pt-8">
              <p className="font-display text-2xl">Discover the collection</p>
              <Link to="/shop" className="mt-5 inline-flex items-center gap-3 bg-[#071A32] px-7 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#A17D4F]">
                EXPLORE COLLECTION <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const featured = articles[0]

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
      <section className="relative overflow-hidden bg-[#071A32] px-5 py-20 text-center text-[#F8F5EF] sm:py-28">
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#D9BD91 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-[10px] font-semibold tracking-[0.45em] text-[#D9BD91]">THE LAKHNAVI LIBAAS JOURNAL</p>
          <h1 className="mt-7 font-display text-5xl leading-tight sm:text-7xl">Stories of Style.<br /><span className="italic text-[#D9BD91]">A Heritage of Grace.</span></h1>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/65">
            A journal celebrating Indian fashion, timeless craftsmanship, personal style and the beauty of tradition.
          </p>
          <div className="mx-auto mt-9 h-px w-16 bg-[#D9BD91]" />
          <p className="mt-5 text-[9px] tracking-[0.35em] text-white/55">CULTURE · CRAFT · CONTEMPORARY STYLE</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#8B735D] hover:text-[#071A32]">
          <ArrowLeft size={14} /> Back to Home
        </Link>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="mb-8 flex items-center justify-between border-b border-[#DFD4C7] pb-5">
          <div>
            <p className="text-[9px] tracking-[0.3em] text-[#A17D4F]">HANDPICKED FOR YOU</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Editor's Pick</h2>
          </div>
          <span className="hidden text-[10px] tracking-widest text-[#8B8075] sm:block">01 / FEATURED STORY</span>
        </div>

        <button onClick={() => setSelectedArticle(featured)} className="group grid w-full overflow-hidden bg-white text-left md:grid-cols-2">
          <div className="overflow-hidden">
            <img src={featured.image} alt={featured.title} className="h-[280px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[430px]" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
            <p className="text-[10px] tracking-[0.25em] text-[#A17D4F]">{featured.category}</p>
            <h3 className="mt-5 font-display text-3xl leading-snug sm:text-4xl">{featured.title}</h3>
            <p className="mt-5 text-sm leading-7 text-[#81766D]">{featured.excerpt}</p>
            <span className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em]">
              READ THE STORY <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
            </span>
          </div>
        </button>
      </section>

      <section className="border-y border-[#E5D9CD] bg-[#F3EEE6]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[9px] tracking-[0.3em] text-[#A17D4F]">EXPLORE OUR JOURNAL</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">The Latest Stories</h2>
            </div>
            <div className="relative w-full md:max-w-xs">
              <Search size={16} className="absolute left-0 top-3 text-[#9A8877]" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search stories..." className="w-full border-b border-[#CFC1B1] bg-transparent py-3 pl-7 text-sm outline-none placeholder:text-[#A69A8E] focus:border-[#A17D4F]" />
              {search && <button onClick={() => setSearch("")} className="absolute right-0 top-3 text-[#8B735D]"><X size={15} /></button>}
            </div>
          </div>

          <div className="mt-9 flex gap-3 overflow-x-auto pb-3">
            {categories.map(category => (
              <button key={category} onClick={() => setActiveCategory(category)} className={`shrink-0 border px-5 py-3 text-[9px] tracking-[0.15em] transition ${activeCategory === category ? "border-[#071A32] bg-[#071A32] text-white" : "border-[#D8CBBB] text-[#766B63] hover:border-[#A17D4F]"}`}>
                {category}
              </button>
            ))}
          </div>

          {filteredArticles.length ? (
            <div className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, index) => (
                <article key={article.id} className="group">
                  <button onClick={() => setSelectedArticle(article)} className="block w-full overflow-hidden bg-[#E9E1D7] text-left">
                    <div className="relative overflow-hidden">
                      <img src={article.image} alt={article.title} loading="lazy" className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute bottom-4 left-4 bg-[#F8F5EF] px-4 py-2 text-[9px] tracking-widest text-[#071A32]">{article.category}</span>
                    </div>
                    <div className="pt-5">
                      <div className="flex items-center gap-2 text-[9px] tracking-widest text-[#A17D4F]"><Clock3 size={12} /> {article.read}</div>
                      <h3 className="mt-3 font-display text-2xl leading-snug transition group-hover:text-[#A17D4F]">{article.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#81766D]">{article.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-widest">READ STORY <ArrowRight size={14} /></span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <BookOpen size={30} className="mx-auto text-[#A17D4F]" />
              <p className="mt-4 font-display text-2xl">No stories found</p>
              <p className="mt-2 text-sm text-[#81766D]">Try another search or category.</p>
              <button onClick={() => { setSearch(""); setActiveCategory("ALL STORIES") }} className="mt-5 text-xs tracking-widest text-[#A17D4F] underline">CLEAR FILTERS</button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#071A32] px-5 py-20 text-center text-[#F8F5EF]">
        <p className="text-[9px] tracking-[0.35em] text-[#D9BD91]">THE WORLD OF LAKHNAVI LIBAAS</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Discover pieces that tell a story.</h2>
        <p className="mt-5 text-sm text-white/60">Explore our edit of Indian ethnic wear and timeless styles.</p>
        <Link to="/shop" className="mt-8 inline-flex items-center gap-3 border border-[#D9BD91] px-8 py-4 text-[10px] tracking-[0.2em] text-[#D9BD91] transition hover:bg-[#D9BD91] hover:text-[#071A32]">
          EXPLORE THE COLLECTION <ArrowRight size={15} />
        </Link>
      </section>
    </main>
  )
}
