import React from 'react'
import HeroCard from '../../ui/cards/HeroCard'
import CounterCard from '../../ui/cards/CounterCard'
import { useAOS } from '../../../hooks/asoAnimation/useAOS'
import Button from '../../ui/buttons/Button'


const HomeHero = ({ counterCardArray, typedText, arrayOfSrc }) => {
    useAOS({ duration: 1500, once: false });
    return (
        <section data-aos="fade-right" className=' bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-2xl shadow dark:shadow dark:shadow-gray-400 flex items-center'>
            <div className='grid grid-cols-1 lg:grid-cols-2 '>
                <div className='grid items-center'>
                    <div className='md:grid grid-cols-2 gap-4 lg:block'>
                        <div>
                            <div>
                                <h1 className='text-3xl sm:text-5xl md:text-4xl lg:text-5xl font-bold'>We build premium digital experiences for ambitious teams.</h1>
                                <p className='flex gap-1 mt-2 md:mt-4 lg:mt-2 items-center'>
                                    <span className='sm:text-2xl font-medium'>Launch faster</span>
                                    <span className=''>—</span>
                                    <span className='font-bold sm:text-xl text-blue-600'>{typedText}</span>
                                </p>
                            </div>
                            <div className='mt-6 space-y-4 sm:space-y-0 md:space-y-5 lg:space-y-0 sm:flex md:block lg:flex gap-6 px-4 md:px-0 md:pr-20 lg:pr-0 lg:p-0'>
                                <Button buttonName="Get a Free Demo" className='w-full text-xl lg:text-sm font-semibold flex justify-center items-center px-4 sm:px-8 py-2 sm:py-3 lg:px-4 lg:py-2 bg-blue-500 text-white dark:text-gray-200 rounded-lg' />
                                <Button buttonName="See Our Work" className='border w-full text-xl lg:text-sm font-semibold flex justify-center items-center px-4 sm:px-8 py-2 sm:py-3 lg:px-4 lg:py-2 bg-transparent dark:text-gray-300 rounded-lg' RipplesClassName="hover:scale-100 hover:-translate-y-1" />
                            </div>
                        </div>
                        <div className='hidden md:block lg:hidden'>
                            <HeroCard
                                className=""
                                arrayOfSrc={arrayOfSrc}
                                title="SaaS Dashboard" subTitle="Admin panel with analytics" />
                        </div>
                    </div>
                    <div className='flex mt-8 md:mt-14 lg:mt-4 justify-between sm:px-4'>
                        {
                            counterCardArray.map((items, idx) => {
                                return (
                                    <CounterCard key={idx} label={items.label} endNumber={items.number} />
                                )
                            })
                        }
                    </div>
                </div>
                <div className='mt-10 lg:mt-0 md:hidden lg:block lg:ps-20 lg:p-5 flex items-center'>
                    <HeroCard
                        className=""
                        arrayOfSrc={arrayOfSrc}
                        title="SaaS Dashboard" subTitle="Admin panel with analytics" />
                </div>
            </div>
        </section>
    )
}

export default HomeHero
