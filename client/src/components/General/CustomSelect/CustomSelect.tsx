import Select, {type Options, type SingleValue, type StylesConfig } from "react-select"
import type { OptionType } from "../../../types"

type CustomSelectPropsType = {
    opts: Options<OptionType>,
    styles?: StylesConfig<OptionType, false>,
    changeFn: (value: SingleValue<OptionType>) => void,
    val: OptionType
}

export default function CustomSelect({ opts, changeFn, val, styles={} } : CustomSelectPropsType){
    return(
        <Select options={opts} onChange={changeFn} value={val} isSearchable={false} styles={styles}/>
    )
}