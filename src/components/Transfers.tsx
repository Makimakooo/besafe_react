export default function Transfers() {
  const services = [
    "Подача авто по Києву протягом 1 години",
    "Поїздки по всій Україні",
    "Супровід заходів, переміщення між об’єктами",
    "Маршрути узгоджуються індивідуально",
  ];

  return (
    <section id="transfers" className="py-24 px-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <h2 className="text-3xl font-semibold text-center mb-8">Трансфери</h2>
      <ul className="max-w-md mx-auto space-y-2">
        {services.map((s, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              ✓
            </span>
            {s}
          </li>
        ))}
      </ul>
      <div className="text-center mt-8">
         <button
        onClick={() => {
          const form = document.getElementById("form");
          form?.scrollIntoView({ behavior: "smooth" });
        }}
        className="px-8 py-4 bg-green-700 text-white font-semibold rounded-2xl hover:bg-green-800 transition-colors duration-200"
      >
        Залишити запит
      </button>
      </div>
    </section>
  );
}