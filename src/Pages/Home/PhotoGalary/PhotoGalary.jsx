import React from "react";

const PhotoGalary = () => {
  const images = [
    "https://i.ibb.co.com/fGrd1KVB/MV5-BNz-Qx-Nz-Qx-Njk5-NV5-BMl5-Ban-Bn-Xk-Ft-ZTgw-NTI4-MTU0-Mz-E-V1-FMjpg-UX1000.jpg",
    "https://i.ibb.co.com/RpQ2vXBF/images.jpg",
    "https://i.ibb.co.com/WNgYsW3m/download-2.jpg",
    "https://i.ibb.co.com/PZ50tbf7/images-2.jpg",
    "https://i.ibb.co.com/ds5NzXQ7/download-1.jpg",
  ];
  return (
   <div className="px-4 md:px-8 lg:px-16 py-6">
      <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-700 to-red-900 mb-6">
        Movie Gallery
      </h1>

      {/* Responsive layout: horizontal scroll on mobile, grid on tablet+ */}
      <div className="flex flex-row gap-4 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 md:gap-4">
        {images.map((url, index) => (
          <div
            key={index}
            className="min-w-[140px] md:min-w-0 overflow-hidden rounded-xl shadow-lg group cursor-pointer"
          >
            <img
              src={url}
              alt={`Movie ${index + 1}`}
              className="w-full h-48 sm:h-56 md:h-60 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-105 group-hover:brightness-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGalary;
