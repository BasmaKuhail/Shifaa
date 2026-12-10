import Image from "next/image";
import { Dispatch } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { Contrast } from "lucide-react";

import AttachmentProfileIcon from "@/components/AttachmentProfileIcon";
import profile from "@/public/icons/profile/profile.svg";
import logout from "@/public/icons/profile/logout.svg";
import medication from "@/public/icons/profile/medication.svg";
import settings from "@/public/icons/profile/settings.svg";
import switchTo from "@/public/icons/profile/switch.svg";
import createPharm from "@/public/icons/profile/createPharm.svg";
import invitaions from "@/public/icons/invitations.svg"
import ArrowRight from "@/public/icons/profile/arrowRight.svg";
import joinPharm from "@/public/icons/profile/joinPharm.svg";

import { logout as logoutService } from "@/services/auth";
import { User } from "@/types/UserType";
import { clearUserNotifications } from "@/lib/notifications";
import ProfileIconContainer from "../ProfileIconContainer";

type Props = {
  user: User;
  setIsSettingsOpen: Dispatch<React.SetStateAction<boolean>>;
};

export default function MainMenu({ user, setIsSettingsOpen }: Props) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const dropDownItems = [
    {
      title: "حسابي",
      icon: profile,
      opened: true,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/editProfile");
      },
    },
    {
      title: "تغيير كلمة المرور",
      icon: settings,
      opened: false,
      arrow: ArrowRight,
      onclick: () => setIsSettingsOpen(true),
    },
    {
      title: "انضمام كصيدلي",
      icon: switchTo,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/switch-to-pharmacist");
      },
    },
    {
      title: "إنشاء صيدلية",
      icon: createPharm,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/create-pharmacy");
      },
    },
    {
      title: "الطلبات والدعوات",
      icon: invitaions,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/requests&received-invitaions");
      },
    },
    {
      title: "طلب دواء",
      icon: medication,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/request-medication");
      },
    },
    {
      title: "طلب انضمام لصيدلية",
      icon: joinPharm,
      opened: false,
      arrow: ArrowRight,
      onclick: () => {
        router.push("/join-pharmacy-request");
      },
    },
    {
      title: "تسجيل خروج",
      icon: logout,
      opened: false,
      onclick: async () => {
        try {
          await logoutService();
        } catch (e) {
          console.error(e);
        }

        localStorage.removeItem("token");
        clearUserNotifications(user.id);
        localStorage.removeItem("user");
        localStorage.removeItem("shifaa-medical-chat-messages");
        localStorage.removeItem(`shifaa-medical-chat-v2-${user.id}`);
        window.location.href = "/auth/login";
      },
    },
  ];

  const pharmacistArr = dropDownItems.filter((item) => {
    if (item.title === "انضمام كصيدلي") {
      return false;
    }

    if (user?.pharmacy_id && (item.title === "إنشاء صيدلية" || item.title === "طلب انضمام لصيدلية")) {
      return false;
    }

    return true;
  });

  const userArr = dropDownItems.filter(
    (item) => item.title !== "إنشاء صيدلية" && item.title !== "طلب انضمام لصيدلية" 
  );
  const adminArr = dropDownItems.filter(
    (item) =>
      item.title !== "انضمام كصيدلي" &&
      item.title !== "إنشاء صيدلية" &&
      item.title !== "طلب دواء"
  );

  const itemsToShow =
    user.role === "pharmacist" ? pharmacistArr : user.role === "admin" ? adminArr : userArr;

  return (
    <div>
      <div className="flex w-full flex-row justify-between border-b border-b-black-200 pb-5">
        <div className="flex flex-row items-center gap-4">
          <ProfileIconContainer width={40} isCircle={false} />

          <div dir="rtl" className="flex flex-col">
            <p className="text-sm font-semibold">{user.firstName}</p>
            <p className="text-sm text-black-500">{user.email}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-6 pt-5">
        <label htmlFor="profile-theme" className="flex items-center gap-4 text-sm font-[500]">
          <Contrast size={24} aria-hidden="true" />
          المظهر
        </label>
        <select
          id="profile-theme"
          aria-label="المظهر"
          className="rounded-sm border border-black-200 bg-white p-2 text-sm text-black-600"
          value={theme ?? "system"}
          disabled={!theme}
          onChange={(event) => setTheme(event.target.value)}
        >
          <option value="system">تلقائي (حسب الجهاز)</option>
          <option value="light">فاتح</option>
          <option value="dark">داكن</option>
        </select>
      </div>
      <div className="flex flex-col gap-2 pt-5">
        {itemsToShow.map((item, index) => (
          <div
            key={index}
            className="flex cursor-pointer flex-row items-center justify-between p-2 px-6 hover:bg-black-100"
            onClick={item.onclick}
          >
            <div className="flex flex-row gap-4">
              <Image src={item.icon} alt="icon" width={24} />
              <p className="text-sm font-[500]">{item.title}</p>
            </div>
            {item.arrow && <Image className="scale-x-[-1]" src={item.arrow} alt="arrow" />}
          </div>
        ))}
      </div>
    </div>
  );
}
