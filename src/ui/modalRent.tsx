import React, { useState } from "react";

interface ModalRentProps {
  isOpen: boolean;
  onClose: () => void;
  carName: string;
  pricePerDay: number;
  onRent: (result: string) => void;
}

export default function ModalRent({
  isOpen,
  onClose,
  carName,
  pricePerDay,
  onRent,
}: ModalRentProps) {
  const [startDate, setStartDate] = useState("");
  const [days, setDays] = useState(1);

  if (!isOpen) return null;

  const handleCalculate = () => {
    const total = days * pricePerDay;
    const result = `Аренда ${carName} з ${startDate} на ${days} дн. — ${total} грн.`;
    onRent(result);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-xl px-2 py-1 rounded hover:bg-gray-800 transition-colors"
        >
          ×
        </button>
        <h3 className="text-2xl mb-4">Розрахунок оренди {carName}</h3>
        <div className="flex flex-col gap-4">
          <label>
            Дата початку:
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 p-2 w-full rounded-lg bg-gray-800 border border-gray-600 text-white"
            />
          </label>
          <label>
            Кількість днів:
            <input
              type="number"
              min={1}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="mt-1 p-2 w-full rounded-lg bg-gray-800 border border-gray-600 text-white"
            />
          </label>
          <p>Ціна за день: {pricePerDay} грн.</p>
          <p>Загальна ціна: {days * pricePerDay} грн.</p>
          <button
            onClick={handleCalculate}
            className="px-4 py-2 bg-green-700 rounded-lg hover:bg-green-800"
          >
            Розрахувати
          </button>
        </div>
      </div>
    </div>
  );
}