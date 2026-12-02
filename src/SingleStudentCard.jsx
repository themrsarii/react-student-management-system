
import React from 'react'

const SingleStudentCard = ({ name, age, clas, dob, email, index }) => {

  const initials = name
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()

  const formattedDate = dob
    ? new Date(`${dob}T00:00:00`).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : 'Not provided'

  return (
    <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-orange-400 transition-colors duration-200">

      {/* Top Accent */}
      <div className="h-[3px] bg-orange-500" />

      <div className="p-5">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex items-center gap-3 min-w-0">

            <div className="w-12 h-12 shrink-0 bg-[#f5f1eb] text-[#292929] flex items-center justify-center rounded-md font-bold text-sm">
              {initials}
            </div>

            <div className="min-w-0">
              <h3 className="font-bold text-[16px] text-gray-900 truncate">
                {name}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Student Profile
              </p>
            </div>

          </div>

          <span className="text-[11px] font-semibold text-orange-700 bg-orange-50 px-2 py-1 rounded shrink-0">
            #{String(index + 1).padStart(3, '0')}
          </span>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-5" />

        {/* Details */}
        <div className="grid grid-cols-2 gap-y-5">

          <div>
            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-1">
              Age
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {age} Years
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-1">
              Class
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {clas}
            </p>
          </div>

          <div className="col-span-2">
            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-1">
              Date of Birth
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {formattedDate}
            </p>
          </div>

        </div>

        {/* Email Footer */}
        <div className="mt-5 pt-4 border-t border-gray-100">

          <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-1">
            Email Address
          </p>

          <p className="text-sm text-gray-700 break-all">
            {email}
          </p>

        </div>

      </div>

    </article>
  )
}

export default SingleStudentCard
