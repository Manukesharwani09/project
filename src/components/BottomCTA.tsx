import React from 'react';

export const BottomCTA: React.FC = () => {
  return (
    <>
      <section className="bg-gradient-to-r from-teal-100 via-purple-50 to-orange-100 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm text-gray-600 mb-2">Powered by Eleven v3 (alpha)</p>
          </div>

          <div className="text-center">
            <p className="text-lg font-medium text-gray-800 mb-4">
              EXPERIENCE THE FULL AUDIO AI PLATFORM
            </p>
          </div>
        </div>
      </section>

      <div className="text-center mt-6">
        <button className="bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors">
          SIGN UP
        </button>
      </div>
    </>
  );
};
