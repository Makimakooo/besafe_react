export default function Hero() {
  return (
    <section
      id="main"
      className="relative min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center text-white"
    >
      <div className="absolute inset-0"></div>
      <div className="relative max-w-3xl p-10 text-center rounded-2xl">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-semibold mb-6">
          БРОНЬОВАНІ АВТОМОБІЛІ ТА СЕРВІС ПРЕМІУМ-КЛАСУ В ОРЕНДУ
        </h1>
        <p className="mt-8 text-lg">
          Конфіденційні трансфери, охоронний супровід та сервісне обслуговування броньованих авто по Києву та Україні
        </p>
        <button
      onClick={() => {
        const form = document.getElementById("form");
        form?.scrollIntoView({ behavior: "smooth" });
      }}
      className="inline-block mt-8 px-8 py-4 text-2xl border border-white rounded-2xl hover:bg-green-800 transition transform hover:scale-105 hover:shadow-lg"
    >
      Залишити запит
    </button>
      </div>
    </section>
  );
}