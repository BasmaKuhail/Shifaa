import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

const labels: Record<string, string> = {
  "/": "home", "/pharmacy-dashboard/pharmInfo": "pharmacy", "/pharmacy-dashboard/medicine-requests": "requests",
  "/pharmacy-dashboard/add-medicine": "addMedicine", "/pharmacy-dashboard/invitations": "invitations",
  "/pharmacy-dashboard/my-medicines": "medicines", "/admin-dashboard/pharmacist-requests": "pharmacistRequests",
  "/admin-dashboard/pharmacy-requests": "pharmacyRequests", "/admin-dashboard/medicines": "addMedicines", "/help": "help",
};

type NavItemProps = {
  icon: React.ElementType;
  label: string;
  link: string;
};
export default function NavItem({ icon: Icon, label, link }: NavItemProps){
    const router = useRouter();
    const { t } = useTranslation("common");
    return(
        <div 
            className={
                `w-full flex flex-row gap-3 p-2 text-21px items-center
                rounded-[5px] text-black-600
                cursor-pointer 
                border-s-2 border-transparent
                hover:bg-blue-100 
                ${router.pathname === link ? "text-blue-1000 bg-blue-100 border-s-blue-1000" : ""}
            `} 
            onClick={() => router.push(link)}
        >
            <Icon className="w-5 h-5" />
            <p className="text-btn">{labels[link] ? t(`dashboardNav.${labels[link]}`) : label}</p>
        </div>
    )
}
