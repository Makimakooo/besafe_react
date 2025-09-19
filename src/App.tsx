import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Cars from "./components/Cars";
import Transfers from "./components/Transfers";
import Form from "./components/Form";
import Footer from "./components/Footer";
import Map from "./components/Map";

export default function App() {
  const [prefillComment, setPrefillComment] = useState("");

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <Hero />
      <About />
      <Cars setPrefillComment={setPrefillComment} />
      <Transfers />
      <Form prefillComment={prefillComment} />
      <section className="w-full px-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <Map />
      </section>
      <Footer />
    </div>
  );
}