import { Navbar } from "@/components/bajgo/navbar"
import { Hero } from "@/components/bajgo/hero"
import { Features } from "@/components/bajgo/features"
import { Banner } from "@/components/bajgo/banner"
import { VendorBenefits } from "@/components/bajgo/vendor-benefits"
import { LalamoveSection } from "@/components/bajgo/lalamove-section"
import { BottomFeatures } from "@/components/bajgo/bottom-features"
import { Footer } from "@/components/bajgo/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Banner />
      <VendorBenefits />
      <LalamoveSection />
      <BottomFeatures />
      <Footer />
    </main>
  )
}
