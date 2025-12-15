import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/bars/Navbar'
import Footer from '../components/common/footers/Footer'

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            {/* mt-20 md:mt-28 lg:mt-24 mb-6 px-4 sm:px-6 md:px-8 */}
            <div className=''>
                <Outlet />
            </div>
                <Footer />
        </div>
    )
}

export default MainLayout
