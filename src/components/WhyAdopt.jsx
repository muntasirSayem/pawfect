const WhyAdopt = () => {
  return (
    <div className="w-full bg-[#e8f0eb] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-bold text-[#24483d] sm:text-3xl">
          Why Adopt Pets?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
          Adopting a pet gives an animal a second chance at life. Instead of
          buying, you can provide a loving home to a pet in need and make a
          positive difference.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 text-center">
            <div className="text-3xl">❤️</div>
            <h3 className="mt-3 font-semibold text-[#24483d]">Save a Life</h3>
            <p className="mt-2 text-sm text-gray-500">
              Give homeless pets a second chance at a happy life.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center">
            <div className="text-3xl">🏡</div>
            <h3 className="mt-3 font-semibold text-[#24483d]">Find a Friend</h3>
            <p className="mt-2 text-sm text-gray-500">
              Welcome a loyal companion into your family.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center">
            <div className="text-3xl">🐾</div>
            <h3 className="mt-3 font-semibold text-[#24483d]">
              Make a Difference
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Support animal welfare and encourage responsible adoption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyAdopt;
