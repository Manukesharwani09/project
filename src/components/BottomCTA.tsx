import React from 'react';

export const BottomCTA: React.FC = () => {
  return (
    <>
      <section className="bg-gradient-to-r from-teal-100 via-purple-50 to-orange-100 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm text-gray-600 mb-2">
              Powered by Eleven v3 (alpha)
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-col md:flex-row items-center justify-center mt-6 max-w-2xl mx-auto">
  <p className="text-lg font-medium text-gray-800 mb-0 md:mr-4">
    EXPERIENCE THE FULL AUDIO AI PLATFORM
  </p>
  <button
    className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3 min-w-[100px] h-10 font-bold text-base bg-black text-white hover:bg-gray-900 transition-colors shadow-none"
  >
    SIGN UP
  </button>
</div>

    </>
  );
};
