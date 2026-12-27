import search from "@/public/icons/search"
import fillter from "@/public/icons/fillterBlue"

import { IconImage as Image } from "@/components/home/Icon";
import GradientBtn from "../GradiantBtn";
import { useState } from "react";
import MobileFilter from "./mobileFilter/MobileFilter";
import { useRouter } from "next/router";
import { Dispatch, SetStateAction } from "react";
import { showAlert } from "@/components/alerts/AlertContainer";

type SearchInputProps = {
    isHome?:boolean;
    label: string;
    value: string;
    onChange: (value: string) => void;
    dosageForm?:string | null,
    setSelectedDosageForm?: Dispatch<SetStateAction<string>>,
    min?:number,
    max?:number,
    setMin?:Dispatch<SetStateAction<number>>,
    setMax?:Dispatch<SetStateAction<number>>,
      regionId?:number | undefined;
  setRegionId?:Dispatch<SetStateAction<number | undefined>>
  subregionId?:number | undefined;
  setSubregionId?:Dispatch<SetStateAction<number | undefined>>
}


export default function SearchInput({
    isHome=true,
    label,
    value,
    onChange,
    dosageForm,
    setSelectedDosageForm,
    min,
    max,
    setMin,
    setMax,
    regionId,
    setRegionId,
    subregionId,
    setSubregionId,
}:SearchInputProps){
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const router = useRouter()
    const isEnglish = router.locale === "en";

    const handleSearchClick = () => {
        if (isHome && (value.trim() === "")) {
            showAlert({
                type:"Hint",
                title: isEnglish ? "Notice" : "تحذير",
                message: isEnglish ? "Enter a search term to get started." : "ادخل نص لبدء البحث"
            })
        }
        if(value.trim() === ""){
            return
        }
        if (isHome){
            const query = new URLSearchParams();
            query.set("search_input", value.trim());
            if (dosageForm) {
                query.set("dosage_form", dosageForm);
            }
            query.set("min_price", String(min));
            query.set("max_price", String(max));
            
            if (regionId !== undefined) {
                query.set("region", String(regionId));
            }

            if (subregionId !== undefined) {
                query.set("sub_region", String(subregionId));
            }
            void router.push(`/search-medicine?${query.toString()}`);
            
        }
    }
    return(<>
        <div dir={isEnglish ? "ltr" : "rtl"} className="relative w-full">
            <Image 
                alt=""
                width={15}
                src={search} 
                className={`hidden lg:block md:block absolute ${isEnglish ? "left-5" : "right-5"} top-1/2 -translate-y-1/2 cursor-pointer z-10`}
                onClick={handleSearchClick} />
            <button
                type="button"
                aria-label={isEnglish ? "Open filters" : "فتح الفلاتر"}
                aria-expanded={isFilterOpened}
                onClick={() => setIsFilterOpened((opened) => !opened)}
                className={`absolute ${isEnglish ? "left-5" : "right-5"} top-1/2 z-10 block -translate-y-1/2 cursor-pointer lg:hidden md:hidden`}
            >
                <Image 
                    alt=""
                    src={fillter} 
                />
            </button>
             
            <input 
                onChange={(e) => {onChange(e.target.value)} }
                type="text" 
                value={value}
                aria-label={label}
                dir="auto"
                onKeyDown={(event) => {
                    if (event.key === "Enter") handleSearchClick();
                }}
                placeholder={label}
                className={`w-full
                    h-[52px] md:h-[55px]
                    bg-white
                    border border-black-200
                    rounded-[30px]
                    ${isEnglish ? "text-left pl-12 pr-32" : "text-right pr-12 pl-32"}
                    focus:outline-none
                    text-sm
                    text-black-500
                    `}
            />
            <div 
                className={`
                    absolute
                    ${isEnglish ? "right-2 lg:right-1 md:right-2" : "left-2 lg:left-1 md:left-2"}
                    top-7
                    lg:top-1/2
                    md:top-1/2
                    -translate-y-1/2
                    w-auto
                    h-[44px] md:h-[49px]`}
            >
                <div className="hidden lg:block md:block  h-full">
                    <GradientBtn 
                    text={isEnglish ? "Search" : "ابدأ البحث"}
                        onClick={handleSearchClick} px={10} rounded="30"/>
                </div>
                <div className="block lg:hidden md:hidden h-[90%]">
                    <GradientBtn image ariaLabel={isEnglish ? "Search" : "ابدأ البحث"} onClick={handleSearchClick} px={5} rounded="30"/>
                </div>
            </div>
            
            
        </div>
        {isFilterOpened && setSelectedDosageForm && setMin && setMax && (
            <MobileFilter
                setIsFilterOpened={setIsFilterOpened}
                dosage={dosageForm ?? ""}
                setSelectedDosageForm={setSelectedDosageForm}
                min={min ?? 1}
                setMin={setMin}
                max={max?? 200}
                setMax={setMax}
            />
        )}</>
    )
}
