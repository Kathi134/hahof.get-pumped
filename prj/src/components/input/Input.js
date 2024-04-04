import Select from 'react-select'
import TimeSpanInput from './TimeSpanInput'
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";


export default function Input({ name, label, type, defaultValue, ref, 
  isMulti, options, onChange,
  time, setTime
}) {
  function validate() {
    onChange();
  }

  return (<>
      {type === 'Select' 
        ? <Select 
              name="categories"  ref={ref}
              styles={multiRemoveStyle} theme={selectTheme} isMulti={isMulti}
              options={options} defaultValue={options}
              onChange={onChange}/>
        : type === 'TimeSpan' 
            ? <TimeSpanInput time={time} setParentTime={setTime}/>
        : <input type={type} name={name} ref={ref} defaultValue={defaultValue}/>
      }
      <label htmlFor={label}>{label}</label>
    </>
  )
}
