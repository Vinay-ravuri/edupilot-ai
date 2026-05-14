import Navbar from '../components/Navbar'

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="flex flex-col items-center justify-center mt-24 px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Your AI Study Partner
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mb-8">
          Access university resources, generate AI notes, practice quizzes,
          and prepare for placements — all in one platform.
        </p>
        <div className="flex gap-4">
          <a href="/signup" className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm hover:bg-blue-700">
            Get Started Free
          </a>
          <a href="/login" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg text-sm hover:bg-gray-50">
            Login
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home