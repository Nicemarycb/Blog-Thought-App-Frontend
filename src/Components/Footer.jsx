import React from 'react'

function Footer() {
    return (
        <>

            <div className='mt-8 w-full bg-black  px-8 md:px-[500px] flex md:flex-row flex-col items-start md:justify-between text-sm md:text-md py-8'>
                <div className='flex flex-col text-white'>
                    <p>Featured blogs</p>
                    <p>Most Viewed</p>
                    <p>Reasers Choice</p>

                </div>
                <div className='flex flex-col text-white'>
                    <p>Forum</p>
                    <p>Support</p>
                    <p>Recent Post</p>

                </div>
                <div className='flex flex-col text-white'>
                    <p>Privacy Policies</p>
                    <p>About us</p>
                    <p>Terms &  Conditions</p>

                </div>
            </div>
            <p className='py-2 pb-2 text-center text-white bg-black'>All Right Reversed @Blogging Platform 2024</p>

        </>

    )
}

export default Footer
