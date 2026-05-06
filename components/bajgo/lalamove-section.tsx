import Image from "next/image"

export function LalamoveSection() {
  return (
    <section className="bg-gradient-to-br from-[#dbeafe] via-[#e0ecfa] to-[#c7d8f0] py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              Instant Delivery Powered by{" "}
              <span className="text-primary font-extrabold text-3xl md:text-4xl">
                Lalamove
              </span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0">
              {"Manage instant and scheduled deliveries with Lalamove's professional riders"}
            </p>
            <ul className="mt-6 space-y-3 text-foreground text-sm md:text-base">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Instant Delivery in Minutes
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Scheduled Delivery Options
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Auto Payment Transfers
              </li>
            </ul>
          </div>

          {/* Right Illustration */}
          <div className="flex-1 flex justify-center md:justify-end">
            <Image
              src="/images/lalamove-delivery.jpg"
              alt="BajGo delivery rider on an orange scooter"
              width={460}
              height={360}
              className="w-full max-w-sm md:max-w-md object-contain rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
