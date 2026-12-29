import '../Auth.css'

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AuthForm from '../../../components/Auth/AuthForm/AuthForm';
import AuthInput from '../../../components/Auth/AuthInputs/AuthInput';
import AuthHeader from '../../../components/Auth/AuthHeader/AuthHeader';
import axios from 'axios';
import { toast } from 'react-toastify';
import ErrorMessage from '../../../components/General/ErrorMessage/ErrorMessage';
import { data } from 'react-router';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_URL,
    validateStatus: () => true
});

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

    async function registrationFunction(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        api.post('/auth/register', { username: username, password: password }).then( async res => {
            const { status, data } : {status: number, data: { message?: string, accessToken?: string, refreshToken?: string }} = res;

            if(data.message){
                toast.error(data.message);
            }

            if(status === 201){
                toast.success("Succesfull register!");
                window.auth.saveAccess(data.refreshToken);
                await window.auth.saveToken(data.refreshToken);
            }

            console.log(window.auth.getAccess())
        })
    }

    return (
        <div className='auth'>
            <AuthHeader isLogin={false} />
            <main>
                <ErrorMessage />
                <AuthForm heading={t('auth.registration')} submitFn={registrationFunction} buttonText={t('auth.registerButton')}>
                    <AuthInput type='text' changeFn={changeUsernameInput} val={username} text={t('auth.username')} />
                    <AuthInput type='password' changeFn={changePasswordInput} val={password} text={t('auth.password')} />
                </AuthForm>
            </main>

        </div>
    )
}