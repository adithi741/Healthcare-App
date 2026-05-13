import { Navigate } from 'react-router-dom'

function RoleProtectedRoute({ children, allowedRole }) {

  const role = localStorage.getItem('role')

  if (role !== allowedRole) {

    return <Navigate to='/home' />
  }

  return children
}

export default RoleProtectedRoute