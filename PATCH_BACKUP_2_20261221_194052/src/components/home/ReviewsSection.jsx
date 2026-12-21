
import { Star } from "lucide-react"

const reviews = [
  { name: "Aarohi Sharma", city: "Delhi", rating: 5, text: "The chikankari work looks so delicate. The fabric feels lovely and the finishing is beautiful." },
  { name: "Priya Verma", city: "Lucknow", rating: 5, text: "Loved the traditional design. It has that elegant Lucknowi feel I was looking for." },
  { name: "Meera Kapoor", city: "Mumbai", rating: 5, text: "Such a graceful outfit. The detailing looks beautiful and it is perfect for family functions." },
  { name: "Ananya Singh", city: "Kanpur", rating: 5, text: "The colour is lovely and the overall look is very elegant. Would love to explore more designs." },
  { name: "Isha Gupta", city: "Jaipur", rating: 4, text: "Beautiful design and a lovely ethnic look. I really liked the embroidery details." },
  { name: "Kavya Malhotra", city: "Gurugram", rating: 5, text: "The outfit looks so classy. It feels like something I can wear for many special occasions." },
  { name: "Ritika Agarwal", city: "Noida", rating: 5, text: "Loved the elegant styling and traditional touch. The design is subtle and beautiful." },
  { name: "Nandini Mishra", city: "Varanasi", rating: 5, text: "The Lucknowi-inspired detailing is beautiful. It has a very timeless and graceful look." },
  { name: "Sana Khan", city: "Hyderabad", rating: 5, text: "Such a pretty ethnic collection. I especially love the fine embroidery and colour choices." },
  { name: "Pooja Mehta", city: "Ahmedabad", rating: 4, text: "A very elegant design. The overall presentation and styling are really appealing." },
  { name: "Simran Kaur", city: "Chandigarh", rating: 5, text: "The outfit has a beautiful festive feel without looking too heavy. Loved the design." },
  { name: "Rhea Sinha", city: "Patna", rating: 5, text: "Beautiful traditional aesthetic. The detailing makes the outfit look very special." },
  { name: "Shreya Joshi", city: "Pune", rating: 5, text: "I love outfits that feel both traditional and modern. This collection has that balance." },
  { name: "Aditi Saxena", city: "Bareilly", rating: 4, text: "The design is elegant and the embroidery gives it a lovely handcrafted appearance." },
  { name: "Muskan Ali", city: "Bhopal", rating: 5, text: "The colour palette is so pretty. These designs are perfect for a graceful ethnic wardrobe." },
  { name: "Tanvi Desai", city: "Surat", rating: 5, text: "Really liked the saree styling. It looks sophisticated and perfect for celebrations." },
  { name: "Neha Srivastava", city: "Prayagraj", rating: 5, text: "The collection has a beautiful traditional charm. I would definitely explore more styles." },
  { name: "Diya Chawla", city: "Amritsar", rating: 4, text: "Very pretty designs with a lovely ethnic touch. The overall look feels premium." },
  { name: "Fatima Sheikh", city: "Indore", rating: 5, text: "The embroidery-inspired patterns are beautiful. I like the soft and elegant styling." },
  { name: "Mansi Tiwari", city: "Gorakhpur", rating: 5, text: "A lovely collection for anyone who appreciates traditional Indian outfits." },
  { name: "Avni Bansal", city: "Faridabad", rating: 5, text: "The designs look graceful and versatile. I really like the understated elegance." },
  { name: "Zoya Siddiqui", city: "Aligarh", rating: 5, text: "Beautiful ethnic styling and lovely colours. The collection feels thoughtfully curated." },
  { name: "Palak Jain", city: "Jodhpur", rating: 4, text: "I liked the classic look and the attention to small design details." },
  { name: "Sakshi Yadav", city: "Agra", rating: 5, text: "The Anarkali designs look stunning. Perfect inspiration for festive dressing." },
  { name: "Khushi Arora", city: "Ludhiana", rating: 5, text: "Such a pretty collection. The designs feel elegant without being over the top." },
  { name: "Ayesha Mirza", city: "Kolkata", rating: 5, text: "I love the traditional Indian aesthetic. The saree collection looks especially graceful." },
  { name: "Garima Pandey", city: "Dehradun", rating: 4, text: "Beautiful silhouettes and lovely detailing. The collection has a very refined feel." },
  { name: "Nikita Rao", city: "Bengaluru", rating: 5, text: "The designs are timeless and easy to style for different occasions." },
  { name: "Rashmi Dubey", city: "Jhansi", rating: 5, text: "The Chikankari-inspired collection looks so elegant. Love the traditional craftsmanship theme." },
  { name: "Kritika Goyal", city: "Ghaziabad", rating: 5, text: "The styling is beautiful and the collection has a lovely premium look." },
  { name: "Shalini Reddy", city: "Chennai", rating: 5, text: "I appreciate the graceful designs and the beautiful Indian ethnic inspiration." },
  { name: "Pallavi Roy", city: "Ranchi", rating: 4, text: "Lovely colour combinations and elegant patterns. A very appealing collection." },
  { name: "Harleen Kaur", city: "Jalandhar", rating: 5, text: "The festive designs are gorgeous. I really like the balance of tradition and style." },
  { name: "Nisha Thakur", city: "Shimla", rating: 5, text: "The collection feels elegant and feminine. Beautiful inspiration for special occasions." },
  { name: "Surbhi Chandra", city: "Mathura", rating: 5, text: "The traditional details make these outfits stand out. The designs are lovely." },
  { name: "Madhuri Nair", city: "Kochi", rating: 4, text: "A beautiful selection of Indian ethnic styles. The sarees look particularly graceful." },
  { name: "Rupal Shah", city: "Vadodara", rating: 5, text: "Love the elegant presentation and classic designs. The collection feels very special." },
  { name: "Aanchal Bhatia", city: "Meerut", rating: 5, text: "The outfits have a lovely festive charm. I like the fine details and soft colours." },
  { name: "Sonia Kumari", city: "Muzaffarpur", rating: 5, text: "Beautiful ethnic designs with a timeless feel. The collection is lovely." },
  { name: "Tanya Oberoi", city: "New Delhi", rating: 5, text: "The styling is sophisticated and the designs feel perfect for elegant occasions." },
  { name: "Nupur Saxena", city: "Moradabad", rating: 4, text: "Really liked the traditional patterns and the overall aesthetic of the collection." },
  { name: "Esha Banerjee", city: "Howrah", rating: 5, text: "The saree designs look so graceful. I love the classic Indian fashion inspiration." },
  { name: "Divya Narang", city: "Rohtak", rating: 5, text: "A lovely range of ethnic wear. The designs look elegant and thoughtfully selected." },
  { name: "Mahi Srivastava", city: "Ayodhya", rating: 5, text: "The Lucknowi-inspired look is beautiful. It feels traditional yet very contemporary." },
  { name: "Rachna Bedi", city: "Karnal", rating: 4, text: "The collection has some really pretty designs. I especially like the festive styles." },
  { name: "Saba Qureshi", city: "Aurangabad", rating: 5, text: "Beautiful detailing and a graceful overall look. The collection is worth exploring." },
  { name: "Anushka Dutta", city: "Guwahati", rating: 5, text: "The designs have a lovely understated elegance. Perfect for someone who loves ethnic wear." },
  { name: "Preeti Choudhary", city: "Alwar", rating: 5, text: "The Anarkali styles look gorgeous. I love the traditional silhouettes." },
  { name: "Vanshika Jain", city: "Udaipur", rating: 4, text: "Very elegant collection with beautiful Indian-inspired designs and colours." },
  { name: "Nazia Parveen", city: "Meerut", rating: 5, text: "The collection looks graceful and classic. I really like the Chikankari-inspired aesthetic." }
]

export default function ReviewsSection() {
  return (
    <section className="overflow-hidden bg-[#FAF5F0] py-14 md:py-20">
      <div className="mx-auto max-w-[1450px] px-4 sm:px-7 md:px-10">
        <div className="text-center">
          <p className="mb-3 text-[9px] font-semibold tracking-[0.3em] text-[#A47C50]">
            THE LOVE NOTES
          </p>
          <h2 className="font-display text-4xl text-[#172640] sm:text-5xl">
            Words of Elegance
          </h2>
          <p className="mt-3 text-xs text-[#76635B] sm:text-sm">
            Stories inspired by timeless Indian elegance.
          </p>
          <p className="mt-2 text-[10px] text-[#A47C50]">
            SAMPLE REVIEWS · CUSTOMER VERIFICATION PENDING
          </p>
        </div>
      </div>

      <div className="mt-10 w-full overflow-hidden">
        <div className="flex w-max animate-[review-marquee_100s_linear_infinite] hover:[animation-play-state:paused]">
          {[...reviews, ...reviews].map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="mx-2 flex w-[280px] shrink-0 flex-col border border-[#E8D9CF] bg-white/90 p-6 shadow-sm sm:w-[340px]"
            >
              <div className="mb-4 flex gap-1 text-[#B38B58]">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              <p className="min-h-[105px] flex-1 font-display text-lg leading-relaxed text-[#172640]">
                “{review.text}”
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#EFE5DE] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E5DF] font-display text-lg text-[#8C604D]">
                  {review.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#172640]">
                    {review.name}
                  </p>
                  <p className="mt-1 text-[10px] text-[#8A7770]">
                    {review.city}, India
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes review-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[review-marquee_100s_linear_infinite\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
