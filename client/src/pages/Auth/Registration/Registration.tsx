import '../Auth.css'

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AuthForm from '../../../components/Auth/AuthForm/AuthForm';
import AuthInput from '../../../components/Auth/AuthInputs/AuthInput';
import AuthHeader from '../../../components/Auth/AuthHeader/AuthHeader';

export default function Registration() {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const { t } = useTranslation();


    function changeUsernameInput(e: React.ChangeEvent<HTMLInputElement>) {
        setUsername(e.target.value)
    }

    function changePasswordInput(e: React.ChangeEvent<HTMLInputElement>) {
        setPassword(e.target.value)
    }

    async function registrationRequest() {
        
    }

    return (
        <div className='auth'>
            <AuthHeader isLogin={false} />
            <main>
                <AuthForm heading={t('auth.registration')} buttonFn={() => null} buttonText={t('auth.registerButton')}>
                    <AuthInput type='text' changeFn={changeUsernameInput} val={username} text={t('auth.username')} />
                    <AuthInput type='password' changeFn={changePasswordInput} val={password} text={t('auth.password')} />
                </AuthForm>
            </main>

        </div>
    )
}