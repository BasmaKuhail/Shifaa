import React, { useState } from 'react';
import addAttatchmentIcon from "@/public/icons/switchToPharmacist/addAttatchment";
import showPass from "@/public/icons/showPass";
import unshowPass from "@/public/icons/unshowPass";
import { IconImage as Image } from "@/components/home/Icon";
import ErrorMsg from './ErrorMsg';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
type InputProps = {
    label: string;
    type: 'text' | 'email' | 'password' | 'textarea' | 'file' | 'number';
    inputText: string;
    value: string | File | null;
    onChange: (value: string | File | null) => void;
    isTrue: boolean;
    editable?:boolean;
    errorMsg?: string;
    isRequired?: boolean;
    passwordHint?: boolean;
}


const Input = React.memo(({label, type, inputText, value, onChange, isTrue, editable=true, errorMsg, isRequired = true, passwordHint = true}: InputProps) =>{
    const isEnglish = useRouter().locale === 'en';
    const { t } = useTranslation('common');
    const [inputType, setInputType] = useState<'text' | 'email' | 'password' | 'textarea' | 'file' | 'number'>(type);
    const togglePasswordVisibility = () => {
        setInputType((prev) => (prev === 'password' ? 'text' : 'password'));
    };



    return (
        <div dir={isEnglish ? 'ltr' : 'rtl'} className="flex flex-col gap-1">
            <nav className='flex gap-2 flex-row items-center'>
                <label className="text-sm font-bold text-start">{label}</label>
                {isRequired && <span className="text-red-500 text-btn">*</span>}
                {!isRequired && <span className="text-gray-400 text-sm">{isEnglish ? '(optional)' : '(اختياري)'}</span>}
                
            </nav>
            <div className="relative mb-5">
                {(type == 'textarea') ? (
                    <textarea 
                        rows={10}
                        dir="auto"
                        className={`border rounded-inpt p-2 w-full text-start focus:outline-none text-inpt
                            ${
                            value
                                ? isTrue
                                ? 'border-[#1A71F6]'
                                : 'border-[#FF1F1F]'
                                : ''
                            }
                            ${'border-[#D1D1D1] focus:border-[#1A71F6] '}
                        `}
                        value={typeof value === 'string' ? value : ''}
                        placeholder={inputText}
                        onChange={(e) => {onChange(e.target.value)} }
                        readOnly={!editable}>
                    </textarea>
                )  : type === 'file' ? (
                    <div className="relative border border-[#D1D1D1] rounded-inpt h-[52px] md:h-[45px] flex items-center justify-center cursor-pointer overflow-hidden">
                        
                        {/* Hidden real input */}
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer bg-white"
                            onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                onChange(file);
                            }}
                            disabled={!editable}
                        />

                        {/* Custom UI */}
                        <div className="flex items-center gap-2 pointer-events-none text-xs text-gray-500">
                            <Image 
                                src={addAttatchmentIcon} 
                                alt='add attachment'
                                width={18}
                                height={18}
                            />
                            {value instanceof File && (
                                <span >
                                    {value.name}
                                </span>
                            )}
                        </div>
                    </div>
                ) : (
                    <input 
                        onChange={(e) => {onChange(e.target.value)} }
                        type={inputType} 
                        value={typeof value === 'string' ? value : ''}
                        placeholder={inputText}
                        dir="auto"
                        maxLength={type === 'password' ? 15 : undefined}
                        onCopy={(e) => type === 'password' && inputType === 'password' && e.preventDefault()}
                        onPaste={(e) => type === 'password' && inputType === 'password' && e.preventDefault()}
                        onContextMenu={(e) => type === 'password' && inputType === 'password' && e.preventDefault()}
                        onCut={undefined}
                        disabled={!editable}
                        className={`border rounded-inpt p-2 w-full text-start focus:outline-none text-inpt h-[52px] md:h-[45px] bg-white
                            ${
                            value
                                ? isTrue
                                ? 'border-[#1A71F6]'
                                : 'border-[#FF1F1F]'
                                : ''
                            }
                            ${editable? "":"cursor-not-allowed"}
                            border-[#D1D1D1] focus:border-[#1A71F6]
                        `}
                    />
                )}
                {type === 'password' && 
                    <Image
                        src={inputType === 'password' ? unshowPass : showPass}
                        alt="show-hide"
                        className={`absolute ${isEnglish ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 cursor-pointer`}
                        onClick={togglePasswordVisibility} />
                }
      
            </div>
                { type === 'password' && passwordHint && !errorMsg && !label.includes("تأكيد كلمة المرور") && label !== "كلمة المرور الحالية" ?
                    <ErrorMsg text={t('auth.passwordHint')} isRed={false}/>
                    : !label.includes("تأكيد كلمة المرور") && <ErrorMsg text= {errorMsg || "\u00A0"} isRed={true}/> 
                }

        </div>
    )
});
export default Input;
