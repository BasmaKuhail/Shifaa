import { IconImage as Image } from "@/components/home/Icon";
import { StaticImageData } from "next/image";
import x from "@/public/icons/header/x"
import Box from "./FilterItemBox";
import { Dispatch, SetStateAction } from "react";
import MinimumDistanceSlider from "../PriceSlider";
import { dosageForms } from "@/config/dosageForms";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";


type filterProps ={
    setIsFilterOpened:(isMenuOpened: boolean) => void,
    dosage: string,
    setSelectedDosageForm: Dispatch<SetStateAction<string>>,
    min:number,
    max:number,
    setMin:Dispatch<SetStateAction<number>>,
    setMax:Dispatch<SetStateAction<number>>,
    
}
const MIN_PRICE = 1;
const MAX_PRICE = 200;
export default function MobileFilter ({
    setIsFilterOpened,
    dosage,
    setSelectedDosageForm,
    min, max, setMin, setMax
}:filterProps) {
    const { t } = useTranslation("common");
    const isEnglish = useRouter().locale === "en";
    const handleMinChange = (value: number) => {
        const clampedValue = Math.max(
        MIN_PRICE,
        Math.min(value, max),
        );

        setMin(clampedValue);
    };
    const handleMaxChange = (value: number) => {
        const clampedValue = Math.min(
        MAX_PRICE,
        Math.max(value, min),
        );

        setMax(clampedValue);
    };
      const handleSliderChange = (
            newMin: number,
            newMax: number,
        ) => {
            setMin(newMin);
            setMax(newMax);
        };
    const handleResetPrice = () => {
        setMin(MIN_PRICE);
        setMax(MAX_PRICE);
    };
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="relative z-50 pointer-events-auto bg-white p-4 flex flex-col gap-3 py-5 rounded-[14px]">
            <button
                type="button"
                aria-label={t("search.closeFilters")}
                onClick={() => setIsFilterOpened(false)}
                className="w-fit cursor-pointer"
            >
                <Image src={x} alt="x" />
            </button>
            
            <div className="flex flex-row items-center justify-center">
                <p className="font-bold text-21px text-center">{t("search.filters")}</p>
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex flex-row justify-between items-center ml-5">
                    <p className="font-[500] text-btn">{t("search.dosageForm")}</p>
                    <button onClick={()=> setSelectedDosageForm("")} className="hover:underline text-xs">{t("search.reset")}</button>
                </div>
                
                <div className="flex flex-wrap gap-1">
                    {dosageForms.map((item) => (
                        <Box
                            key={item.value}
                            title={t(`search.forms.${item.key}`)}
                            isSelected={item.value === dosage}
                            onClick={() => setSelectedDosageForm(item.value)}
                        />
                    ))}
                </div>
            </div>
            <div className="flex flex-row justify-between items-center ml-5">
                <p className="font-[500] text-btn">{t("search.price")}</p>
                <button onClick={()=> handleResetPrice()} className="hover:underline text-xs">{t("search.reset")}</button>
            </div>
            <div className="flex flex-col items-center gap-1">
                
            <div className="flex flex-row w-full items-center justify-center gap-5">

                <div className="flex flex-row gap-1 items-center text-black-500">
                    <input 
                        className="w-[90px] h-[35px] p-2 border border-black-200 rounded-full" 
                        type="number"
                        value={max}
                        onChange={(e) =>
                            handleMaxChange(Number(e.target.value))
                        }
                        name="max"
                        min={min} 
                        max={MAX_PRICE}
                    />₪
                </div>
                                <div className="flex flex-row gap-1 items-center text-black-500">
                    <input 
                        className="w-[90px] h-[35px] p-2 border border-black-200 rounded-full" 
                        type="number"
                        value={min}
                        onChange={(e) =>
                            handleMinChange(Number(e.target.value))
                        }
                        name="min"
                        min={MIN_PRICE} 
                        max={max}
                    />₪
                </div>
            </div>
            <MinimumDistanceSlider min={min} max={max} onChange={handleSliderChange}/>
            </div>
        </div>
    )
}
