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
import { useRouter } from "next/router";
import { featuresArr, services, tipsArr } from "@/config/homeSec";
import { useState } from "react";

import whoAreWe from "@/public/images/whoAreWe.jpg"
import RequestMed from "@/public/images/RequestMed.png"
import ContatcSec from "./contactForm/ContactFormSec";

import homeHeroImg from "@/public/images/empty.png"


import AnimatedCapsule from "./AnimatedCapsule";

import { useRef, type PointerEvent } from "react";

export default function Home (){
    const heroRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const isEnglish = router.locale === "en";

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
    const textSec = isEnglish ? [
        { secTitle: "About us", header: [{ text: "With Shifaa,", color: "black" }, { text: "care comes together", color: "blue" }], paragraphText: "Shifaa helps people in Gaza find reliable information about medicines. We bring pharmacy information together so you can search, compare and check availability in one place.", button: { btnText: "Learn more", onClick: () => router.push("/about-us") }, image: whoAreWe, dir: "rtl" },
        { secTitle: "Medicine requests", header: [{ text: "Request your medicine", color: "black" }], paragraphText: "If you cannot find your medicine, submit a request and nearby pharmacies can help make it available.", button: { btnText: "Request medicine", onClick: () => router.push("/request-medication") }, image: RequestMed, dir: "ltr" },
    ] : [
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

    return(
        <div className='w-full flex flex-col overflow-x-hidden'>
            <div
                className="bg-blue-100 relative overflow-hidden lg:min-h-[600px]"
                onPointerMove={handleMouseMove}
                onPointerLeave={resetMouse}
            >
                            {/* Hero artwork */}
                            <div
                ref={heroRef}
                className={`relative w-fit max-w-full lg:w-[45%] lg:max-w-[611px] lg:pt-[50px] ${isEnglish ? "ml-auto scale-x-[-1]" : "mr-auto"}`}
            >
                {/* Background Image */}
                <Image
                    src={homeHeroImg}
                    alt=""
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
                
                <Title title={isEnglish ? "Our services" : "خدماتنا"} bgColor="blue"/>
                <HeaderText text={isEnglish ? "Here for you, always" : "نحن معك في كل وقت"} color="black"/>
                <SubHeader text={isEnglish ? "We are here to help you find your medicine" : "متواجدون دائمًا لمساعدتك في العثور على دوائك"} color="black"/>
                <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col md:flex-row lg:flex-row justify-between items-center w-full mt-5 px-4 md:px-8 lg:px-20 xl:px-30 pt-4 gap-5 mb-20">
                    {(isEnglish ? services.map((service, index) => ({ ...service, ...[
                        { header: "Request medicine", text: "Save time and request a medicine if it is not available.", link: "Request medicine" },
                        { header: "Find pharmacies", text: "Find nearby pharmacies and the information you need.", link: "Our pharmacies" },
                        { header: "Contact us", text: "Have a question or need support? Our team is here to help.", link: "Contact us" },
                    ][index] })) : services).map((srvs, indx) =>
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
                        inlineHeader={isEnglish && index === 0}
                    />)}
            </div>
           
           <div>
                <Work 
                    title={isEnglish ? "How it works" : "آلية العمل"}
                    header={{text: isEnglish ? "How does Shifaa work?" : "كيف تعمل منصة شفاء؟", color:"white"}}
                    subHeader={{text: isEnglish ? "Find your medicine in a few simple steps:" : "ابحث عن دواءك باتباع الخطوات التالية:", color:"white"}}
                    tips = {isEnglish ? [
                        { num: 1, title: "Search by name", text: "Enter the brand or generic name of the medicine you need." },
                        { num: 2, title: "Filter results", text: "Narrow your search by location, dosage form and price." },
                        { num: 3, title: "Compare medicines", text: "Compare results and find a nearby pharmacy with your medicine." },
                        { num: 4, title: "Request medicine", text: "Cannot find what you need? Request it from nearby pharmacies." },
                    ] : tipsArr}
                />
           </div>
            
            <div className="bg-blue-100 w-full h:fit pt-20 px-4 md:px-8 lg:px-20 xl:px-30 ">
                <div className="lg:mb-40 md:mb-40 mb-20 h-full">
                    <Features featuresArr={isEnglish ? featuresArr.map((feature, index) => ({ ...feature, text: ["Search for medicines in pharmacies across Gaza.", "Request medicine from nearby pharmacies and be notified when it becomes available.", "Find medicines quickly without travelling between pharmacies."][index] })) : featuresArr}/>
                </div>
                <div className="mb-30" id="contact"> 
                    <ContatcSec/>
                </div>
            </div>
            
        </div>
    )
}
