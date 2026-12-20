import SecondaryHeader from "./secondaryHeader/SecondaryHeader";
import SearchHome from "./search/Search";
import Image from "next/image";
import homeBgImg from "@/public/images/homeBgImg.webp"
import Title from "./SectionTitle";
import HeaderText from "./HeaderText";
import SubHeader from "./SubHeader";
import ServiceCotainer from "./Service/ServiceContainer";

import TextSec from "./TextSection/TextSec";
import Work from "./howItWorks/HowItWorks";
import Features from "./FeaturesSec/FeaturesSec";
import MobileHeader from "../header/MobileHeader";
import { useRouter } from "next/navigation";
import { featuresArr, services, tipsArr } from "@/config/homeSec";
import { useState } from "react";

import whoAreWe from "@/public/images/whoAreWe.jpg"
import RequestMed from "@/public/images/RequestMed.png"
import ContatcSec from "./contactForm/ContactFormSec";

import homeHeroImg from "@/public/images/bubblesOnly.png"


import AnimatedCapsule from "./AnimatedCapsule";

import { useRef, type PointerEvent } from "react";

export default function Home (){
    const heroRef = useRef<HTMLDivElement>(null);

    const [isCapsuleHovered, setIsCapsuleHovered] =
        useState(false);

    const handleMouseMove = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (!heroRef.current || event.pointerType !== "mouse") {
            return;
        }

        const rect = heroRef.current.getBoundingClientRect();

        setIsCapsuleHovered(
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom
        );
    };

    const resetMouse = () => {
        setIsCapsuleHovered(false);
    };
    const textSec =[
        {
            secTitle:"من نحن", 
            header: [{text: "بالشفاء..",color:"black"}, {text:"تكتمل الحكاية", color:"blue"}],
            paragraphText: "نحن منصة رقمية متخصصة تهدف إلى تنظيم الوصول للمعلومة الدوائية في قطاع غزة. نعمل على توحيد ومركزية بيانات الصيدليات لتمكين المستخدم من البحث والمقارنة والتحقق من التوفر بضغطة زر واحدة. نحن هنا لنحول عناء البحث إلى سهولة الوصول، ولنكون شريكك الموثوق في رحلة التعافي وتوفير التكاليف.",
            button:{btnText:"التعرف على المزيد", onClick:() => router.push("/about-us")},
            image:whoAreWe,
            dir:"rtl"
        },
        {
            secTitle:"طلب الدواء",
            header:[{text: "اطلب دواءك الآن", color:"black"}],
            paragraphText:" إذا لم تجد دواءك، يمكنك تقديم طلب وسوف تعمل أقرب الصيدليات على توفيره لك.",
            button:{btnText:"اطلب الدواء", onClick:() => router.push("/request-medication")},
            image:RequestMed,
            dir:"ltr"
        }
        
    ]
    const router = useRouter()

    return(
        <div className='w-full flex flex-col overflow-x-hidden'>
            <div
                className="bg-blue-100 relative overflow-hidden"
                onPointerMove={handleMouseMove}
                onPointerLeave={resetMouse}
            >
                            {/* Hero artwork */}
                            <div
                ref={heroRef}
                className="relative w-fit max-w-full lg:pt-[50px]"
            >
                {/* Background Image */}
                <Image
                    src={homeHeroImg}
                    alt="Home hero"
                    width={611}
                    height={500}
                    className="block h-auto max-w-full"
                    loading="eager"
                    fetchPriority="high"
                />

                
                <AnimatedCapsule
                    isHovered={isCapsuleHovered}
                    className="absolute inset-0 z-[1] h-full w-full pointer-events-none -scale-y-100"
                />

            </div>

                {/* Desktop view */}
                <div className="absolute inset-0 z-10 pt-[75px] hidden lg:block">
                    <div className="px-4 md:px-8 lg:px-20 xl:px-30 pt-4">
                        <SecondaryHeader />
                    </div>

                    <div id="search" className="mt-20">
                        <SearchHome />
                    </div>
                </div>

                {/* Mobile view */}
                <div className="absolute inset-0 -top-full lg:hidden w-full flex items-center justify-center">
                    <MobileHeader />
                </div>

                <div id="search-mobile" className="-mt-10 lg:hidden mb-40">
                    <SearchHome />
                </div>
            </div>
            
            <div className="flex flex-col items-center justify-center mt-20 gap-1">
                
                <Title title="خدماتنا" bgColor="blue"/>
                <HeaderText text="نحن معك في كل وقت" color="black"/>
                <SubHeader text="متواجدون دائمًا لمساعدتك في العثور على دوائك" color="black"/>
                <div dir="rtl"  className="flex flex-col md:flex-row lg:flex-row justify-between items-center w-full mt-5 px-4 md:px-8 lg:px-20 xl:px-30 pt-4 gap-5 mb-20">
                    {services.map((srvs, indx) => 
                        <ServiceCotainer key={indx} icon={srvs.icon} header={srvs.header} text={srvs.text} link={srvs.link} href={srvs.href}/>
                    )}
                </div>
            </div>
            
            {/* text with motion */}
            <div className="px-4 md:px-8 lg:px-20 xl:px-30 pt-4 ">
                {textSec.map((item, index) => 
                    <TextSec 
                        key={index}
                        secTitle={item.secTitle}
                        header={item.header} 
                        paragraphText= {item.paragraphText}
                        button={item.button}
                        image={item.image}
                        dir={item.dir}
                    />)}
            </div>
           
           <div>
                <Work 
                    title= " آلية العمل" 
                    header={{text: "كيف تعمل منصة شفاء؟", color:"white"}} 
                    subHeader={{text: "ابحث عن دواءك باتباع الخطوات التالية:", color:"white"}}
                    tips = {tipsArr}
                />
           </div>
            
            <div className="bg-blue-100 w-full h:fit pt-20 px-4 md:px-8 lg:px-20 xl:px-30 ">
                <div className="lg:mb-40 md:mb-40 mb-20 h-full">
                    <Features featuresArr={featuresArr}/>
                </div>
                <div className="mb-30" id="contact"> 
                    <ContatcSec/>
                </div>
            </div>
            
            {/* <h1>{t('welcome')}</h1>
            <button
                onClick={() =>
                router.push({ pathname, query }, asPath, { locale: nextLocale })
                }
            >
                Switch to {nextLocale}
            </button> */}
            
        </div>
    )
}