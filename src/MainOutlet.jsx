import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function MainOutlet() {
    return (
        <>
            <nav>
                <li><Link to="/">HOME</Link></li>
                <li><Link to="/about">ABOUT</Link></li>
                <li><Link to="/con">Contact</Link></li>
            </nav>

            <br />
            <Outlet />
        </>
    )
}

export default MainOutlet