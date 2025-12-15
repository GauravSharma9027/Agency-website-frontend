import React from 'react'
import AboutHero from '../components/pages/about/AboutHero'
import OurStory from '../components/pages/about/OurStory'
import Card2 from '../components/ui/cards/Card2'
import FlipCard from '../components/ui/cards/FilpCard'
import Button from '../components/ui/buttons/Button'
import { Link } from 'react-router-dom'

const About = () => {

    const whyChooseUsData = [
        {
            "id": 1,
            "title": "Performance-first",
            "description": "Quality-driven approach, standard tooling and delivery.",
            "icon": "⚡"
        },
        {
            "id": 2,
            "title": "Design-led",
            "description": "Quality-driven approach, standard tooling and delivery.",
            "icon": "🎨"
        },
        {
            "id": 3,
            "title": "Scalable code",
            "description": "Quality-driven approach, standard tooling and delivery.",
            "icon": "🧩"
        },
        {
            "id": 4,
            "title": "Reliable support",
            "description": "Quality-driven approach, standard tooling and delivery.",
            "icon": "🤝"
        }
    ]

    const values = [
        {
            "id": "clarity",
            "title": "Clarity",
            "desc": "Clear scope, transparent pricing and honest timelines."
        },
        {
            "id": "craft",
            "title": "Craft",
            "desc": "High attention to UX details and implementation fidelity."
        },
        {
            "id": "ownership",
            "title": "Ownership",
            "desc": "We ship, iterate and stand behind our work."
        }]

    return (
        <div className=' space-y-10 mt-14 md:mt-28 lg:mt-12 mb-6'>
            {/* hero section */}
            <AboutHero />
            {/* our Story */}
            <section className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-4xl shadow dark:shadow dark:shadow-gray-400 '>
                <OurStory />
            </section>
            {/* Why Choose Us */}
            <section className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-4xl shadow dark:shadow dark:shadow-gray-400 '>
                <div>
                    <div className='text-xl lg:text-2xl font-bold text-center md:text-start'>Why Choose Us</div>
                    <div className='md:flex gap-x-10 space-y-6 mt-8 overflow-x-auto scrollbar-none'>
                        {
                            whyChooseUsData.map((items, idx) => {
                                return (
                                    <Card2 key={idx} description={items.description} icon={items.icon} title={items.title} />
                                )
                            })
                        }
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-4xl shadow dark:shadow dark:shadow-gray-400'>
                <div>
                    <div className='text-xl lg:text-2xl font-bold text-center md:text-start'>Core Values</div>
                    <div className='mt-8 flex flex-col md:flex-row items-center md:justify-center space-y-8 md:space-y-0 md:gap-6 lg:gap-14'>
                        {
                            values.map((items, idx) => {
                                return (
                                    <FlipCard key={idx}
                                        className='lg:w-full'
                                        frontTitle={items.title}
                                        backText={items.desc}
                                    />
                                )
                            })
                        }
                    </div>
                </div>
            </section>

            {/*  */}
            <section className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-4xl shadow dark:shadow dark:shadow-gray-400 '>
                <div className='py-8 flex flex-col justify-between items-center space-y-5'>
                    <h4 className='font-semibold text-xl lg:text-2xl'>Want to see how we work?</h4>
                    <Button buttonName={<Link to="/projects">See more</Link>} className="rounded-full px-8 py-2 font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white" />
                </div>
            </section>
        </div>
    )
}

export default About
