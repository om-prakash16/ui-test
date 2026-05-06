import Image from "next/image"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#dbeafe] via-[#e0ecfa] to-[#c7d8f0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Everything around you,{" "}
              <span className="block">delivered in minutes</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed">
              Sign up your store and increase sales with e-commerce & instant
              delivery powered by
            </p>
            <div className="mt-2">
              <span className="text-xl font-bold italic text-primary">
                Lalamove
              </span>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
              <a
                href="#join"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-full bg-primary text-primary-foreground hover:bg-[#ea6a10] transition-all hover:scale-105 hover:shadow-lg"
              >
                Join as Vendor
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-full border-2 border-foreground text-foreground hover:bg-foreground hover:text-primary-foreground transition-all hover:scale-105 hover:shadow-lg"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex-1 flex justify-center md:justify-end">
            <Image
              src="/images/hero-illustration.jpg"
              alt="Delivery rider on a scooter with packages from FreshMart store"
              width={520}
              height={400}
              className="w-full max-w-md md:max-w-lg object-contain rounded-xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
