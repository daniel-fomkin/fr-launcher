import { useState } from 'react';
import '../Auth.css'
import { useTranslation } from 'react-i18next';
import AuthHeader from '../../../components/Auth/AuthHeader/AuthHeader';
import AuthForm from '../../../components/Auth/AuthForm/AuthForm';
import AuthInput from '../../../components/Auth/AuthInputs/AuthInput';
import { ToastContainer } from 'react-toastify/unstyled';
import { toast } from 'react-toastify';
import axios from 'axios';
import ErrorMessage from '../../../components/General/ErrorMessage/ErrorMessage';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_URL,
    validateStatus: () => true
});

export default function Auth() {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const { t } = useTranslation();

    function changeUsernameInput(e: React.ChangeEvent<HTMLInputElement>) {
        setUsername(e.target.value)
    }

    function changePasswordInput(e: React.ChangeEvent<HTMLInputElement>) {
        setPassword(e.target.value)
    }

    async function loginFunction(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        api.post('/auth/login', { username: username, password: password }).then(async res => {
            const { status, data }: { status: number, data: { message?: string, accessToken?: string, refreshToken?: string } } = res;

            if (data.message) {
                toast.error(data.message);
            }

            if (status === 200) {
                toast.success("Succesfull login!");
                window.auth.saveAccess(data.refreshToken);
                await window.auth.saveToken(data.refreshToken);
            }
        })
    }

    return (
        <div className='auth'>
            <AuthHeader isLogin={true} />
            <main>
                <ErrorMessage />
                <AuthForm heading={t('auth.login')} submitFn={loginFunction} buttonText={t('auth.loginButton')}>
                    <AuthInput type='text' changeFn={changeUsernameInput} val={username} text={t('auth.username')} />
                    <AuthInput type='password' changeFn={changePasswordInput} val={password} text={t('auth.password')} />
                </AuthForm>
            </main>

        </div>
    )
}