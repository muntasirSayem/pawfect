const CareTips = () => {
  return (
    <div className="w-full bg-[#fff1e9] dark:bg-gray-950 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
          Pet Care Tips
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
          Keep your furry friends happy and healthy with these simple everyday
          care tips.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white dark:bg-gray-900 p-6 text-center">
            <div className="text-3xl">🥗</div>
            <h3 className="mt-3 font-semibold text-[#24483d] dark:text-white">
              Healthy Food
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Provide nutritious food suitable for your pet.
            </p>
          </div>

          <div className="rounded-xl bg-white dark:bg-gray-900 p-6 text-center">
            <div className="text-3xl">💧</div>
            <h3 className="mt-3 font-semibold text-[#24483d] dark:text-white">
              Fresh Water
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Always keep clean and fresh water available.
            </p>
          </div>

          <div className="rounded-xl bg-white dark:bg-gray-900 p-6 text-center">
            <div className="text-3xl">🏃</div>
            <h3 className="mt-3 font-semibold text-[#24483d] dark:text-white">
              Daily Exercise
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Keep your pets active with regular playtime.
            </p>
          </div>

          <div className="rounded-xl bg-white dark:bg-gray-900 p-6 text-center">
            <div className="text-3xl">🩺</div>
            <h3 className="mt-3 font-semibold text-[#24483d] dark:text-white">
              Regular Checkups
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Visit a veterinarian to monitor their health.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareTips;
