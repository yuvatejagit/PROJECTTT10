import React from 'react'

export default function App() {
  return (
           <div className="bg-gray-100 min-h-screen">

      {/* Navigation Bar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">University Attendance Portal</h1>
          <div className="text-right">
            <p><span className="font-semibold">Name:</span> Yuva</p>
            <p><span className="font-semibold">Register No:</span> 23CS045</p>
            <p><span className="font-semibold">Department:</span> Computer Science</p>
          </div>
        </div>
      </nav>

      {/* Content Section */}
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Attendance Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Green Card */}
          <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Data Structures</h3>
            <p className="mt-4 text-3xl font-bold">82%</p>
            <p className="mt-2">Status: Good Standing</p>
          </div>

          {/* Yellow Card */}
          <div className="bg-yellow-400 text-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Operating Systems</h3>
            <p className="mt-4 text-3xl font-bold">72%</p>
            <p className="mt-2">Status: Warning Zone</p>
          </div>

          {/* Red Card */}
          <div className="bg-red-500 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Computer Networks</h3>
            <p className="mt-4 text-3xl font-bold">55%</p>
            <p className="mt-2">Status: Shortage</p>
          </div>

          {/* Green Card */}
          <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Database Systems</h3>
            <p className="mt-4 text-3xl font-bold">88%</p>
            <p className="mt-2">Status: Good Standing</p>
          </div>

          {/* Yellow Card */}
          <div className="bg-yellow-400 text-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Software Engineering</h3>
            <p className="mt-4 text-3xl font-bold">65%</p>
            <p className="mt-2">Status: Warning Zone</p>
          </div>

        </div>
      </div>

    </div>
  );
}
