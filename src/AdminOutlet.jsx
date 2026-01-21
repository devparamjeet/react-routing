import React from 'react'
import { Outlet } from 'react-router-dom'

function AdminOutlet() {
    return (
        <>
            ADMIN SIDEBAR <br />
            <Outlet />
        </>
    )
}

export default AdminOutlet