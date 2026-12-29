import type { ReactNode } from 'react'
import './AuthForm.css'

type AuthFormPropsType = {
    heading: string,
    buttonText: string,
    submitFn: (e: React.SubmitEvent<HTMLFormElement>) => void,
    children: ReactNode
}

export default function AuthForm({heading, submitFn, buttonText, children} : AuthFormPropsType ){
    return(
        <form className='auth-form' onSubmit={submitFn}>
            <h2>{heading}</h2>

            <div className='input-container'>
                {children}
            </div>

            <button type='submit' className='auth-button'>{buttonText}</button>
        </form>
    )
}