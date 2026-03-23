export default function GradientSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600" />

      {/* Dark Curve Overlay */}
      <div className="absolute right-0 top-0 h-full w-1/2 bg-black/80 rounded-l-[300px]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 px-8 text-white">
        
        {/* Left */}
        <div className="space-y-4 text-black">
          <p>Web Development</p>
          <p>Mobile App Development</p>
          <p>Design User Interfaces</p>
        </div>

        {/* Right */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">
            S. P. Sineth Vidushan Subasinghe
          </h3>
          <p className="text-gray-300">Associate Software Engineer</p>
          <p className="text-gray-300">UI Designer</p>
          <p className="text-gray-300">Freelancer</p>
        </div>
      </div>

      {/* Button */}
      <button className="absolute bottom-12 px-10 py-4 bg-white/30 backdrop-blur-md rounded-full text-white">
        Contact.
      </button>
    </section>
  );
}
