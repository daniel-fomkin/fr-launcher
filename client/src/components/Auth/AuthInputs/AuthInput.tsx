import './AuthInput.css'

type AuthInputsPropsType = {
    type: string,
    text: string,
    val: string,
    changeFn: (e : React.ChangeEvent<HTMLInputElement>) => void,
}

export default function AuthInput({ type, text, changeFn, val } : AuthInputsPropsType){
    return(
        <label className='auth-input'>
            <span>{text}:</span>
            <input type={type} onChange={changeFn} value={val}/>
        </label>
    )
}