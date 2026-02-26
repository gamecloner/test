import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { VideoGrid } from "@/components/VideoGrid";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background"
    >
      <Navbar />
      <Hero />
      <VideoGrid />
      <Footer />
    </motion.main>
  );
}
