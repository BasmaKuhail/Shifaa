import { useRouter } from "next/router";

type dropDownProps ={
    title: string,
    children: React.ReactNode,
    action:React.ReactNode
}

export default function DropDownMenu({action, title, children}:dropDownProps){
    const isEnglish = useRouter().locale === "en";
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="bg-white w-fit max-w-[calc(100vw-2rem)] min-w-0 rounded-[12px] h-fit flex flex-col p-5 gap-3 border border-black-50 shadow">
            <div className="flex flex-nowrap whitespace-nowrap flex-row justify-between gap-5 items-center w-full">
                <p className="text-inpt text-start">{title}</p>
                {action}
            </div>
            <div className="flex flex-col">
                <div 
                    className="flex flex-col gap-2
                        max-h-[10rem] overflow-y-scroll overflow-x-hidden "
                >
                    {children}
                </div>
            </div>
        </div>
    )
}
