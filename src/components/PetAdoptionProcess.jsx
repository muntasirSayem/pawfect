const PetAdoptionProcess = () => {
  const steps = [
    {
      id: 1,
      icon: "🐾",
      title: "Find a Pet",
      description:
        "Explore our available pets and find the perfect companion for your family.",
    },
    {
      id: 2,
      icon: "📩",
      title: "Send Request",
      description:
        "Submit an adoption request and share your interest in welcoming a pet.",
    },
    {
      id: 3,
      icon: "🏡",
      title: "Welcome Home",
      description:
        "Complete the adoption process and give your new friend a loving home.",
    },
  ];

  return (
    <section className="w-full bg-white px-5 py-16 transition-colors dark:bg-gray-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Pet Adoption Process
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
            Bringing a new friend home is easy. Follow these three simple steps
            to start your adoption journey.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className="rounded-2xl bg-[#fff1e9] p-8 text-center transition-colors dark:bg-gray-900"
            >
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#24483d] text-3xl dark:bg-emerald-700">
                {step.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#24483d] dark:text-emerald-400">
                {step.id}. {step.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetAdoptionProcess;
