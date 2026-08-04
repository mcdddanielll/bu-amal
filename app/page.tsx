import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Navbar */}
      <div className="flex justify-between items-center px-20 py-5 bg-white sticky top-0 shadow-md">

        <div className="text-3xl font-bold text-blue-500">
          Mini Course
        </div>

        <div className="flex gap-10 text-lg">

          <div className="text-black hover:text-blue-500 transition cursor-pointer">
            Home
          </div>

          <div className="text-black hover:text-blue-500 transition cursor-pointer">
            Courses
          </div>

        </div>

        <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
          Login
        </button>

      </div>

      {/* Hero */}
      <div className="flex justify-between items-center px-20 py-16 bg-blue-500">

        <div className="flex flex-col gap-6">

          <div className="text-5xl font-bold text-white">
            Belajar Skill Baru
          </div>

          <div className="text-xl text-white w-[450px]">
            Temukan berbagai kursus menarik untuk meningkatkan kemampuanmu
            dalam dunia teknologi.
          </div>

          <button className="bg-blue-800 text-white px-5 py-3 rounded hover:bg-blue-700 transition w-44">
            Jelajahi
          </button>

        </div>

        <Image
          src="/gambar/karakter.svg"
          alt="hero"
          width={420}
          height={420}
        />

      </div>

      {/* Catalog */}
      <div className="px-20 py-16">

        <div className="text-3xl font-bold text-center text-black mb-10">
          Course Catalog
        </div>

        <div className="grid grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

            <div className="bg-green-500 text-white rounded w-24 text-center py-1">
              Beginner
            </div>

            <Image
              src="/gambar/HTML.svg"
              alt="html"
              width={180}
              height={180}
              className="mx-auto"
            />

            <div className="text-2xl font-bold text-black">
              HTML Dasar
            </div>

            <div className="py-3 text-gray-700">
              Belajar membuat website sederhana menggunakan HTML.
            </div>

            <button className="bg-blue-500 text-white py-2 rounded w-full hover:bg-blue-600 transition">
              Ikuti
            </button>

          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

            <div className="bg-purple-500 text-white rounded w-24 text-center py-1">
              Popular
            </div>

            <Image
              src="/gambar/React.svg"
              alt="react"
              width={180}
              height={180}
              className="mx-auto py-6"
            />

            <div className="text-2xl font-bold text-black">
              React
            </div>

            <div className="py-3 text-gray-700">
              Belajar React dari dasar hingga mampu membuat website modern.
            </div>

            <button className="bg-blue-500 text-white py-2 rounded w-full hover:bg-blue-600 transition">
              Ikuti
            </button>

          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

            <div className="bg-orange-500 text-white rounded w-32 text-center py-1">
              Intermediate
            </div>

            <Image
              src="/gambar/ui.svg"
              alt="uiux"
              width={180}
              height={180}
              className="mx-auto py-6"
            />

            <div className="text-2xl font-bold text-black">
              UI / UX
            </div>

            <div className="py-3 text-gray-700">
              Belajar mendesain tampilan aplikasi yang menarik dan nyaman.
            </div>

            <button className="bg-blue-500 text-white py-2 rounded w-full hover:bg-blue-600 transition">
              Ikuti
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}