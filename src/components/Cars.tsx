import React, { useState } from "react";
import Modal from "../ui/modal";
import ModalRent from "../ui/modalRent";

interface Car {
  id: number;
  name: string;
  desc: string;
  img: string;
  price: number;
}

interface CarsProps {
  setPrefillComment: (value: string) => void;
}

export default function Cars({ setPrefillComment }: CarsProps) {
  const [cars, setCars] = useState<Car[]>([
    { id: 1, name: "GL500", desc: "Mercedes-Benz GL500 — простір, престиж і захист", img: "/autopark/gls.png", price: 4100 },
    { id: 2, name: "W221", desc: "MB S-Class W221 — ділова елегантність і тиша в салоні", img: "/autopark/221.png", price: 3500 },
    { id: 3, name: "LX570", desc: "Lexus LX570 — безпечна класика на складних маршрутах", img: "/autopark/lx570.png", price: 4500 },
    { id: 4, name: "LC300", desc: "Toyota Land Cruiser — техніка, якій довіряють професіонали", img: "/autopark/ToyotaLandCruiser.png", price: 4700 },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"add" | "rent">("add");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [newCar, setNewCar] = useState({ name: "", desc: "", img: "", price: 0 });

  
  const addCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCar.name && newCar.desc && newCar.img && newCar.price > 0) {
      const newCarObj: Car = {
        id: Date.now(),
        ...newCar,
      };
      setCars([...cars, newCarObj]);
      setNewCar({ name: "", desc: "", img: "", price: 0 });
      setModalOpen(false);
    }
  };

  
  const removeCar = (id: number) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  return (
    <section id="cars" className="py-12 px-8 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <h2 className="text-3xl font-semibold text-center mb-8">Наш автопарк</h2>

      <div className="text-center mb-6">
        <button
          onClick={() => {
            setModalType("add");
            setModalOpen(true);
          }}
          className="px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-800"
        >
          Додати авто
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-gray-800/40 rounded-xl p-4 flex flex-col items-center w-full sm:w-[33%] hover:scale-105 transition-transform"
          >
            <div className="relative w-full h-40 mb-3 overflow-hidden rounded-lg">
              <img src={car.img} alt={car.name} className="absolute inset-0 w-full h-full object-contain" />
            </div>
            <p className="text-center">{car.desc}</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => {
                  setSelectedCar(car);
                  setModalType("rent");
                  setModalOpen(true);
                }}
                className="px-4 py-2 bg-green-700 rounded-lg hover:bg-green-800"
              >
                Розрахувати оренду
              </button>
              <button
                onClick={() => removeCar(car.id)}
                className="px-4 py-2 bg-red-700 rounded-lg hover:bg-red-800"
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>

     
      <Modal isOpen={modalOpen && modalType === "add"} onClose={() => setModalOpen(false)}>
        <h3 className="text-2xl mb-4">Додати нове авто</h3>
        <form className="flex flex-col gap-4" onSubmit={addCar}>
          <input
            type="text"
            placeholder="Назва авто"
            value={newCar.name}
            onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
            required
          />
          <input
            type="text"
            placeholder="Опис"
            value={newCar.desc}
            onChange={(e) => setNewCar({ ...newCar, desc: e.target.value })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
            required
          />
          <input
            type="text"
            placeholder="Шлях до зображення (/autopark/...)"
            value={newCar.img}
            onChange={(e) => setNewCar({ ...newCar, img: e.target.value })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
            required
          />
          <input
            type="number"
            placeholder="Ціна за день"
            value={newCar.price}
            onChange={(e) => setNewCar({ ...newCar, price: Number(e.target.value) })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
            required
          />
          <button type="submit" className="px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-800">
            Додати
          </button>
        </form>
      </Modal>

      
      {selectedCar && (
        <ModalRent
          isOpen={modalOpen && modalType === "rent"}
          onClose={() => setModalOpen(false)}
          carName={selectedCar.name}
          pricePerDay={selectedCar.price}
          onRent={(result) => setPrefillComment(result)}
        />
      )}
    </section>
  );
}