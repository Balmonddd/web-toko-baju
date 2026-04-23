import Hero from "../components/Hero";
import BrowseCategories from "../components/BrowseCategories";
import FeaturedProducts from "../components/FeaturedProducts";
import PromoBanner from "../components/PromoBanner";
import ReviewsCollage from "../components/ReviewsCollage";
import RecommendationGrid from "../components/RecommendationGrid";
import Newsletter from "../components/Newsletter";
import ScrollReveal from "../components/ScrollReveal";

function Home() {
  return (
    <>
      <ScrollReveal animation="reveal-scale" threshold={0.05}>
        <Hero />
      </ScrollReveal>
      <ScrollReveal animation="reveal-left">
        <BrowseCategories />
      </ScrollReveal>
      <ScrollReveal animation="reveal-right">
        <FeaturedProducts />
      </ScrollReveal>
      <ScrollReveal animation="reveal-left">
        <PromoBanner />
      </ScrollReveal>
      <ScrollReveal animation="reveal-right">
        <ReviewsCollage />
      </ScrollReveal>
      <ScrollReveal animation="reveal-left">
        <RecommendationGrid />
      </ScrollReveal>
      <ScrollReveal animation="reveal-scale">
        <Newsletter />
      </ScrollReveal>
    </>
  );
}

export default Home;
