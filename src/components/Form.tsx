import React, { useState, useEffect } from "react";

interface FormProps {
  prefillComment: string;
}

export default function Form({ prefillComment }: FormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (prefillComment) setComment(prefillComment);
  }, [prefillComment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const submittedForms = JSON.parse(
      localStorage.getItem("submittedForms") || "[]"
    );
    const newEntry = { name, phone, comment, date: new Date().toISOString() };
    localStorage.setItem(
      "submittedForms",
      JSON.stringify([...submittedForms, newEntry])
    );

    alert("Заявка відправлена на сторадж");
    setName("");
    setPhone("");
    setComment("");
  };

  return (
    <section id="form" className="py-24 px-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <h2 className="text-3xl font-semibold text-center mb-8">
        Залиште запит
      </h2>
      <form
        className="max-w-md mx-auto flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Ваше ім’я"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          required
        />
        <input
          type="tel"
          placeholder="+380XXXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          required
        />
        <textarea
          placeholder="Коментар"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          required
        />
        <button className="p-3 bg-green-700 rounded-lg hover:bg-green-800">
          Надіслати
        </button>
      </form>
    </section>
  );
}