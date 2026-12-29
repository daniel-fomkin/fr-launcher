import { useState } from 'react';
import '../Auth.css'
import { useTranslation } from 'react-i18next';
import AuthHeader from '../../../components/Auth/AuthHeader/AuthHeader';
import AuthForm from '../../../components/Auth/AuthForm/AuthForm';
import AuthInput from '../../../components/Auth/AuthInputs/AuthInput';

export default function Auth(){
    const [username, setUsername] = useState<string>('');
        const [password, setPassword] = useState<string>('');
        const { t } = useTranslation();
    
    
        function changeUsernameInput(e: React.ChangeEvent<HTMLInputElement>) {
            setUsername(e.target.value)
        }
    
        function changePasswordInput(e: React.ChangeEvent<HTMLInputElement>) {
            setPassword(e.target.value)
        }
    
        return (
            <div className='auth'>
                <AuthHeader isLogin={true} />
                <main>
                    <AuthForm heading={t('auth.login')} buttonFn={() => null} buttonText={t('auth.loginButton')}>
                        <AuthInput type='text' changeFn={changeUsernameInput} val={username} text={t('auth.username')} />
                        <AuthInput type='password' changeFn={changePasswordInput} val={password} text={t('auth.password')} />
                    </AuthForm>
                </main>
    
            </div>
        )
}