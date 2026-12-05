import { motion, useReducedMotion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import IntroSpreadSection from "../components/IntroSpreadSection";
import RooftopSection from "../components/RooftopSection";
import MenuSection from "../components/MenuSection";
import LiveMusicSection from "../components/LiveMusicSection";
import GallerySection from "../components/GallerySection";
import ReviewsSection from "../components/ReviewsSection";
import ReservationSection from "../components/ReservationSection";
import LocationSection from "../components/LocationSection";

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <HeroSection />
      <IntroSpreadSection />
      <RooftopSection />
      <MenuSection />
      <LiveMusicSection />
      <GallerySection />
      <ReviewsSection />
      <ReservationSection />
      <LocationSection />
    </motion.main>
  );
}
