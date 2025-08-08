import React, { useRef } from 'react'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {

    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

    

    

    useGSAP(() => {

        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

        projects.forEach((card, index) => {
        gsap.fromTo(
            card,
            {
                y: 50, opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.3 * (index + 1),
                ScrollTrigger: {
                    trigger: card,
                    start: 'top bottom-=100',

                }

            }

        )
    })

        gsap.fromTo(
            sectionRef.current, 
            {opacity: 0},
            {opacity: 1, duration: 1.5}
        )
    }, []);

  return (
    <section id='work' ref={sectionRef} className='app-showcase'>
        <div className='w-full'>
            <div className='showcaselayout'>

                {/* left */}

                <div className='first-project-wrapper' ref={project1Ref}>
                    <div className='image-wrapper'>
                        <img src="/images/codereview2.jpg" alt="code reviewer" />
                    </div>
                    <div className='text-content'>
                        <h2>Reviewing of code and content made easy using CodeTrue</h2>
                        <p className='text-white-50 md:text-xl'>
                            A platform built using React, Tailwind CSS, and Node.js for fast user-friendly experience.
                        </p>
                    </div>
                </div>

                {/* right */}

                <div className='project-list-wrapper overflow-hidden'>
                    <div className='project' ref={project2Ref}>
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="/images/ems2.jpg" alt="Employee Management System" />
                        </div>
                        <h2>Employee Management System</h2>
                    </div>

                    <div className='project' ref={project3Ref}>
                        <div className='image-wrapper bg-[#ffe7eb]'>
                            <img src="/images/cas.jpg" alt="Credit Approval System" />
                        </div>
                        <h2>Credit Approval System</h2>
                    </div>
                </div>
            </div>

        </div>
    </section>
  )
}

export default ShowcaseSection