import { productFeatures } from '#/data/marketing.ts'

export function ProductFeaturesSection() {
  return (
    <section className="page-container section-y flex flex-col gap-4">
      <h2 className="text-heading-1 font-semibold">Product Features</h2>
      <p className="text-secondary text-body-lg">
        Everything between your first draft and the final resume you send, in
        one focused workspace
      </p>
      <div>
        {productFeatures.map((item, index) => (
          <ProductFeatureCard
            key={index}
            idx={index}
            title={item.title}
            subtitle={item.subtitle}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </section>
  )
}

export function ProductFeatureCard({
  idx,
  title,
  subtitle,
  description,
  image,
}: {
  idx: number
  title: string
  subtitle: string
  description: string
  image: string
}) {
  return (
    <div className="w-full py-12 lg:py-16 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
      <div
        className={`flex flex-col justify-between gap-6 ${idx % 2 == 1 ? 'sm:order-1' : 'sm:order-2'}`}
      >
        <h3 className="text-heading-2 font-medium">{title}</h3>
        <div className="flex flex-col gap-2">
          <span className="text-heading-4 font-medium">{subtitle}</span>
          <p className="text-secondary text-body-lg">{description}</p>
        </div>
      </div>
      <img
        src={image}
        alt={title}
        className={`w-full aspect-632/475 rounded-card border border-border object-cover ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}
      />
    </div>
  )
}
