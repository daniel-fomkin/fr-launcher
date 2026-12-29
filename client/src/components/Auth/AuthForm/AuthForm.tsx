import type { ReactNode } from 'react'
import './AuthForm.css'

type AuthFormPropsType = {
    heading: string,
    buttonText: string,
    buttonFn: () => void,
    children: ReactNode
}

export default function AuthForm({heading, buttonFn, buttonText, children} : AuthFormPropsType ){
    return(
        <form className='auth-form'>
            <h2>{heading}</h2>

            <div className='input-container'>
                {children}
            </div>

            <button type='submit' className='auth-button' onClick={buttonFn}>{buttonText}</button>
        </form>
    )
}