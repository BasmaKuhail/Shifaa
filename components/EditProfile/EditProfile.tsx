import { useTranslation } from "next-i18next";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "@/contexts/UserContext";
import Input from "../register/input";
import { validateConfirmPassword, validateInput } from "@/utils/ValidateInput";
import EditProfileSkeleton from "../Skeleton/EditProfileSkeleton";

import { useBreadcrumb } from "@/contexts/BreadcrumbContext"
import Link from "next/link";
import PetrolBtn from "../pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import { showAlert } from "../alerts/AlertContainer";
import { changePassword, updateProfile } from "@/services/editProfile";
import { getApiErrorMessage } from "@/utils/getApiErrorMessage";
import { addUserNotification } from "@/lib/notifications";

export default function EditProfile() {
    const { loading } = useContext(UserContext);
    return loading ? <EditProfileSkeleton /> : <EditProfileForm />;
}

function EditProfileForm() {
  const { t } = useTranslation("common");
    const {user, setUser} = useContext(UserContext);


    const getInitialUserInfo = () => ({
        avatar : user?.avatar || null,
        firstName:  user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        mobileNum: user?.mobileNum || '',
        location: user?.location || '',
    });

    const [updatePasswordData, setUpdatePasswordData] = useState({
        current_password: '',
        password:'',
        password_confirmation:''
    })
    const [userInfo, setUserInfo] = useState(getInitialUserInfo());
    const { setCrumbs } = useBreadcrumb()
    useEffect(() => {
        setCrumbs([
            { title: t("accountFlows.home"), link: "/" },
            { title: t("accountFlows.account"), link: "/editProfile" }
        ])
    }, [t, setCrumbs])
    
    const [changePass, setChangePass] = useState(false);

    const changePasswordOnClick = async() => {
        if(
            !updatePasswordData.current_password.trim() ||
            !updatePasswordData.password.trim() ||
            !updatePasswordData.password_confirmation.trim()
        ){
            showAlert({
                type:"Warning",
                title:t("accountFlows.warning"),
                message: t("accountFlows.passwordRequired")
            })
            return
        }
        try{
            console.log(updatePasswordData);
            await changePassword(updatePasswordData);
            if (user) {
                addUserNotification(user.id, {
                    type: "success",
                    title: t("accountFlows.passwordChanged"),
                    message: t("accountFlows.passwordChangedMessage"),
                    href: "/editProfile",
                });
            }
            showAlert({
                type:"Success",
                title:"Success",
                message: t("accountFlows.passwordChangedAlert")
            })
        }catch (error: unknown) {
            showAlert({
            type: "Error",
            title: t("accountFlows.error"),
            message: getApiErrorMessage(error),
            });
        }
    };
    
    const updateProfileOnClick = async() => {
        try{
            await updateProfile({first_name: userInfo.firstName, last_name: userInfo.lastName, email: userInfo.email});
            if (user) {
                setUser({ ...user, firstName: userInfo.firstName, lastName: userInfo.lastName, email: userInfo.email });
                addUserNotification(user.id, {
                    type: "success",
                    title: t("accountFlows.profileUpdated"),
                    message: t("accountFlows.profileUpdatedMessage"),
                    href: "/editProfile",
                });
            }
            showAlert({
                type:"Success",
                title:"Success",
                message: t("accountFlows.profileUpdatedAlert")
            })
        }catch (error: unknown) {
            showAlert({
            type: "Error",
            title: t("accountFlows.error"),
            message: getApiErrorMessage(error),
            });
        }
    }
    return (
        <div  className="flex flex-col gap-5 md:gap-10 md:mt-0">
            <p className="font-semibold text-27px">{t("accountFlows.accountSettings")}</p>
            <div className="flex flex-col w-full justify-center items-center gap-10">
                {/* <div className="flex flex-col gap-3">
                    <ImageProfile avatar={user?.avatar ? user.avatar : null}/>
                </div> */}
                        
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                    <Input 
                        label={t("accountFlows.firstName")} 
                        type="text" 
                        inputText={user? user.firstName : ""} 
                        value={userInfo.firstName} 
                        onChange={(value) => setUserInfo({ ...userInfo, firstName: typeof value === 'string' ? value : ''})} 
                        isTrue={validateInput(userInfo.firstName, 'text').isValid} 
                    />
                    <Input 
                        label={t("accountFlows.lastName")} 
                        type="text" 
                        inputText={t("accountFlows.enterLastName")}
                        value={userInfo.lastName} 
                        onChange={(value) => setUserInfo({ ...userInfo, lastName: typeof value === 'string' ? value : ''})} 
                        isTrue={validateInput(userInfo.lastName, 'text').isValid} 
                    />
                    <Input 
                        label={t("accountFlows.email")} 
                        type="text" inputText={user? user.email : ""} 
                        value={userInfo.email} onChange={(value) => setUserInfo({ ...userInfo, email: typeof value === 'string' ? value : '' })} 
                        isTrue={validateInput(userInfo.email, 'email').isValid} 
                    />   
                            {/* <Input 
                                label={t("accountFlows.phone")} 
                                type="text" 
                                inputText={t("accountFlows.enterPhone")} 
                                value={userInfo.mobileNum} 
                                onChange={(value) => setUserInfo({ ...userInfo, mobileNum: typeof value === 'string' ? value : ''})}
                                isTrue={validateInput(userInfo.mobileNum, 'mobile').isValid}
                            /> */}
                            {/* <Input 
                                label="الموقع" 
                                type="text" 
                                inputText="ادخل موقعك"
                                value={userInfo.location} 
                                onChange={(value) => setUserInfo({ ...userInfo, location: typeof value === 'string' ? value : ''})} 
                                isTrue={validateInput(userInfo.location, 'text').isValid} 
                            /> */}
                </div>
                <div className="flex flex-row items-center gap-5 w-full justify-start">
                    <PetrolBtn text={t("accountFlows.save")} onClick={updateProfileOnClick}/>
                    <Link href={"/"} className="underline text-sm text-gray-600"> {t("accountFlows.cancel")} </Link>
                </div>

                <div className="flex flex-col w-full items-start justify-start gap-4">
                    <button 
                        onClick={() => setChangePass(true)} 
                        className="text-start w-fit text-black-500 underline cursor-pointer text-inpt"
                    >
                        {t("accountFlows.changePasswordQuestion")}
                    </button>
                    {changePass && 
                        <div className="flex flex-col justify-start items-center w-full gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                                <Input 
                                    label={t("accountFlows.currentPassword")}
                                    type="password" 
                                    passwordHint={false}
                                    inputText={updatePasswordData.current_password || t("accountFlows.enterCurrentPassword")} 
                                    value={updatePasswordData.current_password} 
                                    onChange={(value) =>
                                                setUpdatePasswordData((prev) => ({
                                                ...prev,
                                                current_password: typeof value === "string" ? value : "",
                                                }))
                                            } 
                                    isTrue={true} 
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                                        <Input 
                                            label={t("accountFlows.newPassword")} 
                                            type="password" 
                                            inputText={updatePasswordData.password || t("accountFlows.enterNewPassword")} 
                                            value={updatePasswordData.password} 
                                            onChange={(value) =>
                                                setUpdatePasswordData((prev) => ({
                                                ...prev,
                                                password: typeof value === "string" ? value : "",
                                                }))
                                            }
                                            isTrue={validateInput(updatePasswordData.password, 'password').isValid} 
                                        />
                                        <Input 
                                            label={t("accountFlows.confirmNewPassword")}
                                            type="password" 
                                            passwordHint={false}
                                            inputText={updatePasswordData.password_confirmation || t("accountFlows.confirmNewPassword")} 
                                            value={updatePasswordData.password_confirmation} 
                                            onChange={(value) =>
                                                setUpdatePasswordData((prev) => ({
                                                ...prev,
                                                password_confirmation: typeof value === "string" ? value : "",
                                                }))
                                            }
                                            isTrue={validateInput(updatePasswordData.password_confirmation, 'password').isValid && validateConfirmPassword(updatePasswordData.password, updatePasswordData.password_confirmation)}
                                        />
                            </div>
                            <div className="flex flex-row items-center gap-5 w-full justify-start">
                                <PetrolBtn text={t("accountFlows.changePassword")} onClick={() => changePasswordOnClick()}/>
                            </div>
                        </div>
                    }
                </div>       
            </div> 
        </div>
    )
}
