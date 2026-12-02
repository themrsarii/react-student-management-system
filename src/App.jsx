
import React, { useState } from 'react'
import SingleStudentCard from './SingleStudentCard'

const App = () => {

  const initialFields = {
    name: '',
    age: '',
    clas: '',
    dob: '',
    email: ''
  }

  const [formFields, setFormFields] = useState(initialFields)
  const [data, setData] = useState([])

  const { name, age, clas, dob, email } = formFields

  const handleSubmit = (e) => {
    e.preventDefault()

    setData([...data, formFields])
    setFormFields(initialFields)
  }

  const handleInputFields = (e) => {
    setFormFields({
      ...formFields,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen bg-[#f7f6f3] text-[#252525]">

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Student<span className="text-orange-600">.</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Student Management System
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase tracking-wider">
              Total Students
            </p>
            <p className="text-xl font-semibold tabular-nums">
              {String(data.length).padStart(2, '0')}
            </p>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 pt-28 pb-10">

        {/* Page Introduction */}
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-600 mb-2">
            Dashboard / Students
          </p>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Manage your students.
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Add student information and manage your student records.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8 items-start">

          {/* Student Form Sidebar */}
          <section className="bg-white border border-gray-200 rounded-lg p-6 lg:sticky lg:top-28">

            <div className="mb-6">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
                New Entry
              </span>

              <h3 className="text-xl font-bold mt-1">
                Add Student
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Enter the student's details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <input
                  required
                  value={name}
                  onChange={handleInputFields}
                  type="text"
                  name="name"
                  id="name"
                  placeholder="e.g. Muhammad Sarfaraz"
                  className="w-full bg-[#fafafa] border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label htmlFor="age" className="block text-sm font-medium mb-2">
                    Age
                  </label>

                  <input
                    required
                    min="1"
                    value={age}
                    onChange={handleInputFields}
                    type="number"
                    name="age"
                    id="age"
                    placeholder="Age"
                    className="w-full bg-[#fafafa] border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="clas" className="block text-sm font-medium mb-2">
                    Class
                  </label>

                  <input
                    required
                    value={clas}
                    onChange={handleInputFields}
                    type="text"
                    name="clas"
                    id="clas"
                    placeholder="e.g. 10th"
                    className="w-full bg-[#fafafa] border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors"
                  />
                </div>

              </div>

              <div>
                <label htmlFor="dob" className="block text-sm font-medium mb-2">
                  Date of Birth
                </label>

                <input
                  required
                  value={dob}
                  onChange={handleInputFields}
                  type="date"
                  name="dob"
                  id="dob"
                  className="w-full bg-[#fafafa] border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  required
                  value={email}
                  onChange={handleInputFields}
                  type="email"
                  name="email"
                  id="email"
                  placeholder="student@example.com"
                  className="w-full bg-[#fafafa] border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#252525] hover:bg-orange-600 text-white text-sm font-semibold py-3 rounded-md transition-colors duration-200 active:scale-[0.98]"
              >
                Add Student
                <span className="ml-2">+</span>
              </button>

            </form>

          </section>

          {/* Student Records Section */}
          <section className="min-w-0">

            <div className="flex items-center justify-between mb-5">

              <div>
                <h3 className="text-xl font-bold">
                  Student Records
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  All registered students
                </p>
              </div>

              <span className="text-xs font-medium text-gray-500 border border-gray-200 bg-white px-3 py-2 rounded-md">
                {data.length} Records
              </span>

            </div>

            {data.length > 0 ? (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:max-h-[calc(100vh-220px)] lg:overflow-y-auto lg:pr-2 lg:pb-2">

                {data.map((item, index) => (
                  <SingleStudentCard
                    key={index}
                    {...item}
                    index={index}
                  />
                ))}

              </div>

            ) : (

              <div className="min-h-[350px] bg-white border border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-center p-6">

                <div className="w-14 h-14 bg-[#f7f6f3] rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl text-gray-400">+</span>
                </div>

                <h4 className="font-semibold text-gray-800">
                  No students added yet
                </h4>

                <p className="text-sm text-gray-500 mt-2 max-w-xs">
                  Your student records will appear here once you add your first student.
                </p>

              </div>

            )}

          </section>

        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 mt-12 pt-5">
          <p className="text-xs text-gray-400 text-center">
            Student Management System · Built with React
          </p>
        </footer>

      </div>

    </main>
  )
}

export default App
