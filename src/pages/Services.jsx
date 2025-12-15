import React from 'react'
import HeroServices from '../components/pages/services/HeroServices'
import ThreeDServicesCard from '../components/ui/cards/ThreeDServicesCard'


const Services = () => {
    const counterCardArray = [
        { label: "Projects Completed", number: "120" },
        { label: "Clients Served", number: "40" },
        { label: "Awards Won", number: "9" }
    ]

    const servicesData = [
        {
            icon: "🌐",
            title: "Web Development",
            description: "Fast, accessible, and maintainable React & Node apps.",
            link: "Learn more →",
        },
        {
            icon: "📱",
            title: "Mobile Apps",
            description: "Cross-platform apps with native feel.",
            link: "Learn more →",
        },
        {
            icon: "🎨",
            title: "UI / UX Design",
            description: "User-first design systems & prototypes.",
            link: "Learn more →",
        },
        {
            icon: "🚀",
            title: "SEO & Performance",
            description: "Technical SEO, Core Web Vitals and content strategy.",
            link: "Learn more →",
        },
        {
            icon: "📈",
            title: "Digital Marketing",
            description: "Paid & organic growth strategies.",
            link: "Learn more →",
        },
    ];

    const icons = [
        <svg viewBox="0 0 30 30" className="w-[15px] fill-[#00894d]" xmlns="http://www.w3.org/2000/svg">
            <path d="M 9.9980469 3 C 6.1390469 3 ..." />
        </svg>,
        <svg viewBox="0 0 512 512" className="w-[15px] fill-[#00894d]" xmlns="http://www.w3.org/2000/svg">
            <path d="M459.37 151.716..." />
        </svg>,
        <svg viewBox="0 0 640 512" className="w-[15px] fill-[#00894d]" xmlns="http://www.w3.org/2000/svg">
            <path d="M524.531..." />
        </svg>,
    ];
    return (
        <div>
            <section
                className='mt-14 md:mt-28 lg:mt-16'
            // className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 mt-20 md:mt-28 lg:mt-24 mb-6 rounded-4xl shadow dark:shadow dark:shadow-gray-400'
            >
                <HeroServices counterCardArray={counterCardArray} />
            </section>

            <section>
                <div className="flex flex-wrap gap-10 justify-center mt-10">
                    <ThreeDServicesCard
                        title="UIVERSE (3D UI)"
                        description="Create and share amazing custom 3D UI elements"
                        gradient={["#00ffd6", "#08e260"]}
                        icons={icons}
                    />
                    {
                        servicesData.map((items, idx) => {
                            return (
                                <ThreeDServicesCard
                                    key={idx}
                                    title={items.title}
                                    description={items.description}
                                    gradient={["#ff6a00", "#ee0979"]}
                                    icons={[<span className="text-2xl">{items.icon}</span>]}
                                />
                            )
                        })
                    }
                </div>
            </section>
        </div>
    )
}

export default Services
