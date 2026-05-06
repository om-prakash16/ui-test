import Image from "next/image"

const features = [
  {
    title: "Low 5% Commission",
    description:
      "Pay only 5% commission & delivery charges per sale, balance goes directly to your accounts",
    image: "/images/low-commission.jpg",
  },
  {
    title: "Instant & Scheduled Delivery",
    description:
      "Offer fast, instant delivery in minutes or scheduled delivery at your customers' convenience.",
    image: "/images/instant-delivery.jpg",
  },
  {
    title: "Auto Payment Transfers",
    description:
      "Commissions & delivery charges automatically deducted, rest goes directly into your bank account",
    image: "/images/auto-payment.jpg",
  },
  {
    title: "Vast Vendor Dashboard",
    description:
      "Manage orders, products & sales with our easy-to-use dashboard app.",
    image: "/images/vendor-dashboard.jpg",
  },
]

export function Features() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground">
          <span className="text-primary">bajGo</span> for Vendors
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl border border-border p-6 text-center shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={120}
                  height={100}
                  className="h-24 w-auto object-contain rounded-lg"
                />
              </div>
              <h3 className="text-sm font-bold text-foreground leading-snug">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
