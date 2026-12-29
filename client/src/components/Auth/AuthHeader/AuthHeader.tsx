import './AuthHeader.css'
import { useTranslation } from 'react-i18next'
import type { SingleValue, StylesConfig } from 'react-select'
import CustomSelect from '../../General/CustomSelect/CustomSelect'
import { useState } from 'react'
import { type Languages, type OptionType } from '../../../types'
import { Link } from 'react-router'

const colourStyles: StylesConfig<OptionType, false> = {
    control: (styles) => ({ ...styles, backgroundColor: 'transparent' }),
    option: (styles, { isSelected, isFocused }) => ({ ...styles, 
        backgroundColor: isSelected ?  
            'var(--color-language-selected)' : 
                isFocused ? 
                    'var(--color-accent)' :
                    'var(--color-language-option)' }),

};

export default function AuthHeader({ isLogin }: { isLogin: boolean }) {
    const { t, i18n } = useTranslation()
    const langs: Array<Languages> = [{ value: 'ru', label: 'RU' }, { value: 'lt', label: 'LT' }, { value: 'en', label: 'EN' }]
    const [selectedLanguage, setSelectedLanguage] = useState<Languages>(langs.find(lang => lang.value === i18n.language) ?? langs[0]);

    function changeLanguage(option: SingleValue<OptionType>) {
        if (!option) return

        void i18n.changeLanguage(option.value)
        localStorage.setItem('language', option.value)

        setSelectedLanguage(option);
    }

    return (
        <header>
            <nav>
                <ul>
                    <li className={`${isLogin ? 'active' : ''}`}><Link to="/auth/login">{t('auth.login')}</Link></li>
                    <li className={`${!isLogin ? 'active' : ''}`}><Link to='/auth/register'>{t('auth.registration')}</Link></li>
                </ul>
            </nav>

            <CustomSelect opts={langs} changeFn={changeLanguage} val={selectedLanguage} styles={colourStyles} />
        </header>
    )
}