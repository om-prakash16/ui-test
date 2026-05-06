import Image from "next/image"

const benefits = [
  {
    title: "$0 to join.",
    subtitle: "No hidden fees",
    description: "Zero joining to yaalagoo",
    image: "/images/zero-cost.jpg",
  },
  {
    title: "Earn 5X-10X",
    subtitle: "more revenue",
    description: "Earn 5X-10X more revenue",
    image: "/images/more-revenue.jpg",
  },
  {
    title: "187K+",
    subtitle: "orders delivered",
    description: "Withdraw your earnings daily",
    image: "/images/orders-delivered.jpg",
  },
]

export function VendorBenefits() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground">
          Why Vendors Love{" "}
          <span className="text-primary">bajGo</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-card rounded-xl border border-border p-6 text-center shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <Image
                  src={benefit.image}
                  alt={benefit.title}
                  width={180}
                  height={140}
                  className="h-32 w-auto object-contain rounded-lg"
                />
              </div>
              <h3 className="text-sm font-bold text-foreground">
                <span className="text-primary">{benefit.title}</span>{" "}
                {benefit.subtitle}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
