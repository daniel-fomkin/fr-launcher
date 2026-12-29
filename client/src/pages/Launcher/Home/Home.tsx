import { useState } from 'react'
import CustomSelect from '../../../components/General/CustomSelect/CustomSelect'
import './Home.css'
import type { SingleValue, StylesConfig } from 'react-select';
import type { OptionType } from '../../../types';

export default function Home() {
    const [version, setVersion] = useState<OptionType>({ value: "default", label: "Выберите версию" });

    function changeVersion(value: SingleValue<OptionType>) {
        if (value) setVersion(value);
    }

    const versions = [
        {
            value: 'test',
            label: "1.12.2"
        }
    ]

    const selectStyles: StylesConfig<OptionType, false> = {
        control: (styles) => ({
            ...styles,
            backgroundColor: 'var(--color-version-select)',
            height: '100%',
            borderRadius: '17px',
            border: '0',
            width: '14vw'
        }),
        option: (styles) => ({
            ...styles,
            color: 'var(--color-text-muted)'
        }),
        singleValue: (styles) => ({ ...styles, color: 'var(--color-text-muted)' })

    };

    return (
        <main className='home'>
            <div className='friend-list'>

            </div>

            <div className='game-control'>
                <CustomSelect opts={versions} changeFn={changeVersion} val={version} styles={selectStyles} />
                <button>Играть</button>
            </div>
        </main>
    )
}