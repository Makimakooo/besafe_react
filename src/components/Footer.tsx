
export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white py-5 text-center text-sm">
      <p>&copy; 2025 BESAFE. Всі права захищені.</p>
      <p className="flex justify-center items-center gap-4 flex-wrap mt-2">
        <a href="mailto:besafe.ukraine@gmail.com" className="hover:text-white">
          besafe.ukraine@gmail.com
        </a>
        <span>|</span>
        <a href="tel:+380960396770" className="hover:text-white">
          +38 (096) 039 67 70
        </a>
      </p>
    </footer>
  );
}