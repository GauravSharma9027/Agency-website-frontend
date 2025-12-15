import React from 'react'
import HeroImage from '../../../assets/services/pexels-negativespace-34125.jpg'
import Button from '../../ui/buttons/Button'
import CounterCard from '../../ui/cards/CounterCard'
const HeroServices = ({counterCardArray}) => {
    return (
        <div className='relative'>
            <div className='flex'>
                <div className='hidden md:block w-[35vw] lg:w-[30vw] xl:w-[25vw] min:h-[80vh] md:h-[50vh] lg:h-[75vh] xl:h-[70vh] bg-linear-to-b from-gray-400 via-gray-700 to-gray-950'></div>
                <div className='md:w-[65vw] lg:w-[70vw] xl:w-[75vw] min-h-[50vh] md:h-[50vh] lg:h-[75vh] xl:h-[70vh]'>
                    <img src={HeroImage} className='w-full h-full object-cover' alt="" />
                </div>
            </div>
            <div className='absolute top-0 text-white bg-black/50 lg:bg-black/30 w-full h-full space-y-2 sm:space-y-4 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-14 py-[8vh] '>
                <h6 className='uppercase text-xs sm:text-sm font-bold'>welcome to Business</h6>
                <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold'>Best <span className='text-amber-500'>Handyman</span> <br className='hidden lg:block'/> Services Provider</h1>
                <ul className='flex gap-x-4 font-semibold text-amber-400 text-sm sm:text-xl md:text-2xl'>
                    <li>Commercial</li>
                    <li>Domestic</li>
                    <li>Industrial</li>
                </ul>
                <Button buttonName="View Projects" className=" bg-amber-400 font-bold rounded px-6 py-2 sm:px-8 sm:py-3 2xl:bg-blue-300" RipplesClassName="mt-6 md:mt-8 active:scale-y-115 lg:hover:scale-y-115 duration-200 w-fit hover:scale-100"/>
            </div>
            <div className='absolute -bottom-14 px-8 sm:px-14 md:px-28 lg:px-56 w-full'>
                <div className='h-28 bg-gradient-to-br from-[#e0e4e5] dark:from-[#090c15] via-[#f5f5f5] dark:via-[#090c15] to-[#eaeaea] dark:to-[#090c15] shadow-2xl border border-gray-200 rounded-2xl px-4 flex justify-center items-center gap-4 sm:gap-10 md:gap-10 lg:gap-20'>
                    {/* <div className='flex justify-between'> */}
                        {
                            counterCardArray.map((items, idx) => {
                                return (
                                    <CounterCard key={idx} label={items.label} endNumber={items.number} className=""/>
                                )
                            })
                        }
                    {/* </div> */}
                </div>
            </div>
        </div>
    )
}

export default HeroServices
