import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 border-b border-gray-200">
      <div className="text-xl font-bold text-blue-600">EduPilot AI</div>
      <div className="flex gap-6 text-sm text-gray-600">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/login" className="hover:text-blue-600">Login</Link>
        <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Sign Up</Link>
      </div>
    </nav>
  )
}

export default Navbar