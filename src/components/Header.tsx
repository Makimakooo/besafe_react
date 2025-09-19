export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white shadow-md z-50 p-4">
  <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-1">
    <button
      onClick={() => {
        const main = document.getElementById("main");
        main?.scrollIntoView({ behavior: "smooth" });
      }}
      className="flex items-center gap-2 transform hover:scale-105"
    >
      <img src="/ico/besafe-logo.png" alt="logo" className="w-32 h-auto" />
    </button>
    <nav className="flex flex-wrap justify-center gap-2 sm:gap-4 sm:pr-5">
      <button
        onClick={() => document.getElementById("main")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm text-white border border-white rounded-xl hover:bg-gray-600 hover:scale-105"
      >
        <img src="/ico/home.svg" alt="home" className="w-6 h-6" />
        Головна
      </button>
      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm text-white border border-white rounded-xl hover:bg-gray-600 hover:scale-105"
      >
        <img src="/ico/info.svg" alt="about" className="w-6 h-6" />
        Про нас
      </button>
      <button
        onClick={() => document.getElementById("cars")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm text-white border border-white rounded-xl hover:bg-gray-600 hover:scale-105"
      >
        <img src="/ico/directions_car.svg" alt="cars" className="w-6 h-6" />
        Автопарк
      </button>
      <button
        onClick={() => document.getElementById("transfers")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm text-white border border-white rounded-xl hover:bg-gray-600 hover:scale-105"
      >
        <img src="/ico/compare_arrows.svg" alt="transfers" className="w-6 h-6" />
        Трансфери
      </button>
      <button
        onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm text-white border border-white rounded-xl hover:bg-green-800 hover:scale-105"
      >
        <img src="/ico/order_approve.svg" alt="form" className="w-6 h-6" />
        Залишити запит
      </button>
    </nav>
  </div>
</header>
  );
}