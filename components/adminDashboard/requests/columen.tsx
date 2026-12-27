import { useTranslation } from "next-i18next";
import { ApplicationFile } from "@/types/PharmacistApplication";
import FileViewer from "./FileViewer";

export default function Columen ({c1,c2, fill=false, last=false}:{c1:string, c2:ApplicationFile | string | undefined | null | number, fill?:boolean, last?:boolean}) {
  const { t } = useTranslation("common");
        return(
            <div className="flex flex-row  border-t border-black-200">
                <div className={`p-2 px-3 border-l border-black-200 w-[20%] ${fill ? "bg-blue-100" : ""} ${last ? "rounded-br-[11px]" : ""}`}>
                    <p className="text-btn font-[500]">{c1}</p>
                </div>
                <div className="p-2">
                    {!c2 && <p className="text-btn">{t("dashboard.noAttachment")}</p>}
                    {typeof c2 === "string" && <p className="text-btn">{c2}</p>}
                    {typeof c2 === "object" && <FileViewer file={c2} label={c1} id={c2? c2.id : 0} />}
                </div>

            </div>
        )
    }
