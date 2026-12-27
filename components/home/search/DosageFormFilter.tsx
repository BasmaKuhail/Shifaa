import { Dispatch, SetStateAction } from "react";
import DropDownMenu from "./DropDownMenu";
import { IconImage as Image } from "@/components/home/Icon";
import filterArrowDown from "@/public/icons/filterArrowDown"
import { useTranslation } from "next-i18next";
import { dosageForms } from "@/config/dosageForms";


type filterProps ={
    dosage:string,
    title: string,
    dropDownOpened: string | null,
    setDropDownOpened:Dispatch<SetStateAction<string | null>>,
    setSelectedDosageForm?:Dispatch<SetStateAction<string>>
}
export default function Dosage({dosage, title,dropDownOpened, setDropDownOpened,setSelectedDosageForm}:filterProps){
    const { t } = useTranslation("common");
    const handleClick = () =>{
        setDropDownOpened((prev) => (prev === title ? null : title));
        console.log("title" , dropDownOpened)

    }
    return(
        <div className="relative flex flex-col">
            <div 
                className= {`group  
                    p-2 px-4 rounded-[30px] flex flex-row-reverse gap-3 cursor-pointer w-fit
                    ${(dropDownOpened === title)   ? "bg-gradient-to-r from-[#329CCB] to-[#668DCA] text-white" : "bg-white text-black-600"}
                    hover:bg-gradient-to-r
                    hover:from-[#329CCB]
                    hover:to-[#668DCA]
                    hover:text-white
                    transition duration-200`
                }
                onClick={handleClick}
            >
                <Image
                    src={filterArrowDown} 
                    width={9} 
                    alt={""} 
                    className="transition duration-200"
                />
                    <p className="text-inpt">{title}</p>
                      
            </div>
            <div className="absolute top-full start-0 z-10">
                {(dropDownOpened === title) && <DropDownMenu title={t("search.dosageForm")} action={<button onClick={setSelectedDosageForm? ()=> setSelectedDosageForm("") : ()=> {}} className="hover:underline text-xs">{t("search.reset")}</button>}>
                        {dosageForms.map((element) =>
                            <div key={element.value} className="flex flex-row gap-2 px-3">
                                <input 
                                    className="scale-150 bg-gradient-to-r from-[#329CCB] to-[#668DCA]"
                                    name="dosage-form"
                                    type="checkbox" 
                                    value={element.value}
                                    onChange={setSelectedDosageForm ? () => 
                                        setSelectedDosageForm(element.value) : () => {}
                                    }
                                    checked={element.value == dosage}
                                />
                                    <p className="text-inpt">{t(`search.forms.${element.key}`)}</p>
                            </div>
                        )}
                    </DropDownMenu>
                }
            </div>
        </div>
    )
}
