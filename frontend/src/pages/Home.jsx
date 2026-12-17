import HeroSection from "../components/home/HeroSection"
import CategoryShowcase from "../components/home/CategoryShowcase"
import FeaturedProducts from "../components/home/FeaturedProducts"
import BrandStory from "../components/home/BrandStory"
import Newsletter from "../components/home/Newsletter"

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoryShowcase />
      <FeaturedProducts />
      <BrandStory />
      <Newsletter />
    </>
  )
}
