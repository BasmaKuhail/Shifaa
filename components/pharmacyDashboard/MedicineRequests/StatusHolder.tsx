import { useTranslation } from "next-i18next";

const StatusHolder = ({status}:{status:string}) => {
    const { t } = useTranslation("common");
    const statusStyles: Record<string, string> = {
        active: "bg-accepted",
        approved: "bg-accepted",
        accepted: "bg-accepted",
        pending: "bg-pending",
        rejected: "bg-rejected",
        expired: "bg-rejected",
        unread: "bg-unread",
        available:"bg-accepted",
        not_available: "bg-rejected",
    };
    return(
        <div 
            className={`flex w-fit items-center justify-center p-1 px-5 rounded-[14px] gap-2 ${
                statusStyles[status] || "bg-gray-100"
            }`}
        >
            <p className="font-[500] text-12px text-black-700">{t(`statuses.${status}`, { defaultValue: status })}</p>
        </div>
    )
}
export default StatusHolder;
