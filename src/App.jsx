import React, { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './App.css'

const App = () => {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Firstname is required'),
      lastName: Yup.string().required('Lastname is required'),
      email: Yup.string().email('Invalid email address').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords do not match')
        .required('Please confirm your password')
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      setMessage('')

      try {
        // USE AXIOS HERE FOR BACKEND:
        // Change '/user/register' to your deployed backend URL when needed.
        // Send only the backend fields: firstName, lastName, email, password.
        const response = await axios.post('https://mongo-db-class-4.onrender.com/user/register', {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password
        })

        setMessage(response.data?.message || 'Signup successful!')
        resetForm()
        navigate('/login')
      } catch (error) {
        setMessage(error.response?.data?.message || error.message || 'Signup failed. Please try again.')
      } finally {
        setSubmitting(false)
      }
    }
  })

  return (
    <main className="signup-page">
      <form className="form" onSubmit={formik.handleSubmit} noValidate>
        <p className="title">Register</p>
        <p className="message">Signup now and get full access to our app.</p>

        <div className="flex">
          <label>
            <input
              className="input"
              type="text"
              placeholder=" "
              name="firstName"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <span>Firstname</span>
          </label>

          <label>
            <input
              className="input"
              type="text"
              placeholder=" "
              name="lastName"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <span>Lastname</span>
          </label>
        </div>
        {formik.touched.firstName && formik.errors.firstName ? <p className="error-message">{formik.errors.firstName}</p> : null}
        {formik.touched.lastName && formik.errors.lastName ? <p className="error-message">{formik.errors.lastName}</p> : null}

        <label>
          <input
            className="input"
            type="email"
            placeholder=" "
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <span>Email</span>
        </label>
        {formik.touched.email && formik.errors.email ? <p className="error-message">{formik.errors.email}</p> : null}

        <label>
          <input
            className="input"
            type="password"
            placeholder=" "
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <span>Password</span>
        </label>
        {formik.touched.password && formik.errors.password ? <p className="error-message">{formik.errors.password}</p> : null}

        <label>
          <input
            className="input"
            type="password"
            placeholder=" "
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <span>Confirm password</span>
        </label>
        {formik.touched.confirmPassword && formik.errors.confirmPassword ? <p className="error-message">{formik.errors.confirmPassword}</p> : null}

        <button className="submit" type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'Submitting...' : 'Submit'}
        </button>

        {message && <p className="form-message">{message}</p>}
        <p className="signin">
          Already have an account?{' '}
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault()
              navigate('/login')
            }}
          >
            Signin
          </a>
        </p>
      </form>
    </main>
  )
}

export default App