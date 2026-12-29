const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      petName: "Max",
      owner: "Sarah",
      story:
        "Max found his forever home and now enjoys every moment with his loving family.",
    },
    {
      id: 2,
      petName: "Luna",
      owner: "James",
      story:
        "Luna was once waiting for a home. Now she spends her days playing and spreading happiness.",
    },
    {
      id: 3,
      petName: "Buddy",
      owner: "Emily",
      story:
        "Buddy's adoption brought endless joy to his new family. They are now inseparable.",
    },
  ];

  return (
    <section className="w-full bg-[#fff1e9] px-5 py-16 transition-colors dark:bg-gray-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Success Stories
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
            Every adoption creates a beautiful story. Read about pets who found
            their forever homes through Pawfect.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <div
              key={story.id}
              className="rounded-2xl bg-white p-6 shadow-md transition-colors dark:bg-gray-900"
            >
              <h3 className="text-xl font-bold text-[#24483d] dark:text-emerald-400">
                {story.petName} & {story.owner}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {story.story}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;