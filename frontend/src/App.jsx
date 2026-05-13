import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Cart from './pages/Cart'
import PrescriptionUpload from './pages/PrescriptionUpload'
import Appointments from './pages/Appointments'
import AppointmentHistory from './pages/AppointmentHistory'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import RoleProtectedRoute from './components/RoleProtectedRoute'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import SymptomChecker from './pages/SymptomChecker'

import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path='/' element={<Login />} />

        <Route path='/signup' element={<Signup />} />

        <Route
          path='/home'
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path='/cart'
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path='/appointments'
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path='/history'
          element={
            <ProtectedRoute>
              <AppointmentHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin'
          element={
            <ProtectedRoute>
              <RoleProtectedRoute allowedRole='admin'>
                <AdminDashboard />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path='/doctor'
          element={
            <ProtectedRoute>
              <RoleProtectedRoute allowedRole='doctor'>
                <DoctorDashboard />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path='/checkout'
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path='/orders'
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path='/upload'
          element={
            <ProtectedRoute>
              <PrescriptionUpload />
            </ProtectedRoute>
          }
        />
        <Route
          path='/wishlist'
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />
        <Route
        path='/symptom-checker'
        element={
          <ProtectedRoute>
            <SymptomChecker />
          </ProtectedRoute>
        }
      />

      </Routes>

    </BrowserRouter>
  )
}

export default App