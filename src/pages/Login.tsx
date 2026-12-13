import React from 'react'

const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl overflow-hidden w-full max-w-6xl shadow-2xl">

        {/* Image section - desktop only */}
        <div className="hidden lg:flex items-center justify-center bg-blue-50 p-8">
          <img
            src="/images/login-illustration.png"
            alt="Students learning together"
            className="w-full max-w-md rounded-2xl object-cover"
          />
        </div>

        {/* Form section */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h2>

          <h3 className="text-gray-500 mb-8">
            Continue your learning journey
          </h3>

          <form className="flex flex-col gap-4">

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Email
              </legend>

              <input
                type="email"
                className="input input-bordered w-full"
                placeholder="Enter your email"
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Password
              </legend>

              <input
                type="password"
                className="input input-bordered w-full"
                placeholder="Enter your password"
              />
            </fieldset>

            <div className="flex justify-end">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-neutral w-full mt-2">
              Login
            </button>

          </form>

          <p className="text-center text-gray-500 mt-6">
            Don't have an account?{' '}
            <a href="/register" className="text-blue-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login