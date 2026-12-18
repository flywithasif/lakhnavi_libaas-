import { products } from "../data/products"
import HeroSection from "../components/home/HeroSection"
import HomeCollection from "../components/home/HomeCollection"
import ReelsSection from "../components/home/ReelsSection"
import ReviewsSection from "../components/home/ReviewsSection"
import Newsletter from "../components/home/Newsletter"
import homeBanners from "../data/homeBanners"
import HomeBenefitsBar from "../components/home/HomeBenefitsBar"

const suitProducts = products.filter(p => p.category === "Chikankari")
const sareeProducts = products.filter(p => p.category === "Sarees")
const anarkaliProducts = products.filter(p => p.category === "Anarkali")
const bestSellers = products.filter(p => p.tag === "Bestseller")
const newArrivals = products.filter(p => p.tag === "New Arrival")

export default function Home() {
  return (
    <>
      <HeroSection />

      <HomeCollection
        eyebrow="THE LUCKNOWI SIGNATURE"
        title="The Suit Collection"
        description="Discover the delicate artistry of Chikankari, thoughtfully crafted for timeless elegance."
        banners={homeBanners.suits}
        products={suitProducts}
        link="/chikankari"
      />

      <HomeCollection
        eyebrow="THE ART OF DRAPING"
        title="Sarees of Grace"
        description="Beautiful drapes, refined details and enduring Indian elegance."
        banners={homeBanners.sarees}
        products={sareeProducts}
        link="/sarees"
        reverse
      />

      <HomeCollection
        eyebrow="MOST LOVED"
        title="Bestseller Collection"
        description="The pieces that deserve a special place in your wardrobe."
        banners={homeBanners.bestSellers}
        products={bestSellers}
        link="/shop?collection=best-sellers"
      />

      <ReelsSection />

      <HomeCollection
        eyebrow="A STATEMENT OF GRACE"
        title="The Anarkali Edit"
        description="Elegant silhouettes and exquisite occasionwear, made to be remembered."
        banners={homeBanners.anarkali}
        products={anarkaliProducts}
        link="/shop?category=Anarkali"
        reverse
      />

      <HomeCollection
        eyebrow="JUST ARRIVED"
        title="New Season, New Stories"
        description="Explore the latest additions to the Lakhnavi Libaas collection."
        banners={homeBanners.newArrivals}
        products={newArrivals}
        link="/shop?collection=new-arrivals"
      />

      <ReviewsSection />
      <Newsletter />
      <HomeBenefitsBar />
    </>
  )
}



