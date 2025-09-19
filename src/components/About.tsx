export default function About() {
  return (
    <section id="about" className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center py-12 px-8">
      <div className="absolute inset-0 "></div>
      <div className="relative max-w-3xl text-white text-center">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-semibold mb-6">
          BESAFE — сервіс оренди та обслуговування сертифікованих броньованих автомобілів з водієм.
        </h1>
        <p className="mb-4 text-lg">Окрім оренди, ми пропонуємо:</p>
        <ul className="max-w-md mx-auto text-left space-y-2">
          <li className="flex items-center gap-2">
            <img src="/ico/build_24dp.svg" alt="Build" className="w-8 h-8" />
            Професійне технічне обслуговування сторонніх броньованих авто
          </li>
          <li className="flex items-center gap-2">
            <img src="/ico/no_crash.svg" alt="Check" className="w-8 h-8" />
            Перевірку броні, скла, ходової частини
          </li>
          <li className="flex items-center gap-2">
            <img src="/ico/support_agent.svg" alt="Support" className="w-8 h-8" />
            Сервісне консультування для водіїв та охорони
          </li>
          <li className="flex items-center gap-2">
            <img src="/ico/time.svg" alt="Time" className="w-8 h-8" />
            Подачу авто по Києву до 1 години
          </li>
        </ul>
      </div>
    </section>
  );
}