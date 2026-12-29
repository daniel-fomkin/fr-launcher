import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const savedLanguage = localStorage.getItem('language')
const browserLanguage = navigator.language.toLowerCase().split('-')[0]
const initialLanguage = savedLanguage ?? (['ru', 'lt', 'en'].includes(browserLanguage) ? browserLanguage : 'en')

void i18n
    .use(initReactI18next)
    .init({
        lng: initialLanguage,
        fallbackLng: 'en',
        supportedLngs: ['ru', 'lt', 'en'],
        resources: {
            ru: {
                translation: {
                    auth: {
                        login: 'Вход',
                        loginButton: 'Войти',
                        registration: 'Регистрация',
                        registerButton: 'Зарегистрироваться',
                        username: 'Имя пользователя',
                        password: 'Пароль'
                    }
                }
            },
            lt: {
                translation: {
                    auth: {
                        login: 'Prisijungimas',
                        loginButton: 'Prisijungti',
                        registration: 'Registracija',
                        registerButton: 'Registruotis',
                        username: 'Vartotojo vardas',
                        password: 'Slaptažodis'
                    }
                }
            },
            en: {
                translation: {
                    auth: {
                        login: 'Login',
                        loginButton: 'Login', 
                        registration: 'Registration',
                        registerButton: 'Register',
                        username: 'Username',
                        password: 'Password'
                    }
                }
            }
        },
        interpolation: {
            escapeValue: false
        }
    })

export default i18n
