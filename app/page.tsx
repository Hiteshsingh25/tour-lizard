import type { Metadata } from "next";
import { EssentialGuide } from "@/components/homepage/EssentialGuide";
import { ExperienceShowcase } from "@/components/homepage/ExperienceShowcase";
import { FeaturedTours } from "@/components/homepage/FeaturedTours";
import { FestivalsCalendar } from "@/components/homepage/FestivalsCalendar";
// import { FinalCta } from "@/components/homepage/FinalCta";
import { FoodCuisine } from "@/components/homepage/FoodCuisine";
import { HeritageGems } from "@/components/homepage/HeritageGems";
import { HeritageShowcase } from "@/components/homepage/HeritageShowcase";
import { Hero } from "@/components/homepage/Hero";
import { HomeFaq } from "@/components/homepage/HomeFaq";
import { HomeMotion } from "@/components/homepage/HomeMotion";
// import { LookingFor } from "@/components/homepage/LookingFor";
import { RajasthanMap } from "@/components/homepage/RajasthanMap";
import { RoyalCities } from "@/components/homepage/RoyalCities";
import { ScrollFx } from "@/components/homepage/ScrollFx";
// import { Services } from "@/components/homepage/Services";
// import { TravelStories } from "@/components/homepage/TravelStories";
// import { TrendingDestinations } from "@/components/homepage/TrendingDestinations";
import { TripPlanner } from "@/components/homepage/TripPlanner";
import { FloatingYoutubePlayer } from "@/components/layout/FloatingYoutubePlayer";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeDestinationsLd, pageMeta, travelAgencyLd, websiteLd } from "@/lib/seo";

const title = "Rajasthan Tour Packages | Custom Rajasthan Holidays & Tours";

export const metadata: Metadata = {
  ...pageMeta({
    title,
    description:
      "Explore Rajasthan tour packages covering Jaipur, Udaipur, Jodhpur, Jaisalmer and beyond. Discover royal forts, heritage stays, desert safaris and customised Rajasthan travel itineraries.",
    path: "/",
  }),
  title: { absolute: title },
};

/**
 * The home page: uses the 12-section reference layout sequence (Hero → Destinations → Experiences →
 * Heritage → Food → Festivals → Trip Planner → Map → Essential Guide → Gems → Itineraries → FAQ).
 * Additional project sections are commented out below and preserved intact.
 */
export default function Home() {
  let k = 0;
  const n = () => String(++k).padStart(2, "0");
  return (
    <>
      <JsonLd data={travelAgencyLd()} />
      <JsonLd data={websiteLd()} />
      <JsonLd data={homeDestinationsLd()} />
      <HomeMotion />
      <ScrollFx />
      <FloatingYoutubePlayer />
      <Hero />
      {/* <LookingFor n={n()} /> */}
      <RoyalCities n={n()} />
      {/* <TrendingDestinations n={n()} /> */}
      <ExperienceShowcase n={n()} />
      <HeritageShowcase n={n()} />
      <FoodCuisine n={n()} />
      <FestivalsCalendar n={n()} />
      <TripPlanner n={n()} />
      <RajasthanMap n={n()} />
      <EssentialGuide n={n()} />
      <HeritageGems n={n()} />
      <FeaturedTours n={n()} />
      {/* <Services n={n()} /> */}
      {/* <TravelStories n={n()} /> */}
      <HomeFaq n={n()} />
      {/* <FinalCta n={n()} /> */}
    </>
  );
}
