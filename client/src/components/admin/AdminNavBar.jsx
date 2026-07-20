import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'

const AdminNavBar = () => {
  return (
    <div>
      <Link to='/'>
        <img src={assets.logo} alt="logo" className="w-36 h-auto" />
      </Link>

    </div>
  )
}

export default AdminNavBar