const PetOwnership = () => {
  const tips = [
    {
      id: 1,
      icon: "❤️",
      title: "Love & Attention",
      description:
        "Give your pet plenty of love, care, and attention to keep them happy.",
    },
    {
      id: 2,
      icon: "🏡",
      title: "Safe Environment",
      description:
        "Provide a clean, comfortable, and safe space where your pet can feel at home.",
    },
    {
      id: 3,
      icon: "🥗",
      title: "Proper Nutrition",
      description:
        "Offer healthy and balanced food to support your pet's growth and wellbeing.",
    },
    {
      id: 4,
      icon: "🐾",
      title: "Lifelong Commitment",
      description:
        "Remember that adopting a pet means caring for them throughout their life.",
    },
  ];

  return (
    <section className="w-full bg-[#fff1e9] px-5 py-16 transition-colors dark:bg-gray-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Responsible Pet Ownership
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
            Being a pet parent is a lifelong responsibility. Keep these
            important things in mind before welcoming a pet into your home.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="rounded-2xl bg-white p-6 text-center shadow-md transition-colors dark:bg-gray-900"
            >
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#fff1e9] text-3xl dark:bg-gray-800">
                {tip.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#24483d] dark:text-emerald-400">
                {tip.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetOwnership;
