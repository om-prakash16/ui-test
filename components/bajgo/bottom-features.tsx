import { Percent, Banknote, Truck, LayoutDashboard } from "lucide-react"

const bottomFeatures = [
  {
    icon: Percent,
    title: "Only 5% Commission,",
    subtitle: "No Hidden Fees",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Banknote,
    title: "Zero Payment Hold,",
    subtitle: "Auto Transfers",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Truck,
    title: "Professional & Reliable",
    subtitle: "Lalamove Riders",
    color: "bg-orange-100 text-primary",
  },
  {
    icon: LayoutDashboard,
    title: "Real-Time Dashboard",
    subtitle: "& Vendor App",
    color: "bg-blue-100 text-blue-600",
  },
]

export function BottomFeatures() {
  return (
    <section className="py-10 md:py-14 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {bottomFeatures.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center gap-3"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${feature.color}`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground leading-snug">
                  {feature.title}
                </p>
                <p className="text-sm font-bold text-foreground leading-snug">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
