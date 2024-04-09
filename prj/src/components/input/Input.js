import Select from 'react-select'
import TimeSpanInput from './TimeSpanInput'
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import { forwardRef } from 'react';

export default forwardRef(function Input({ 
  name, label, type, 
  defaultValue, required, disabled,
  isMulti, options, onChange,
}, ref) {
  onChange = onChange ?? (() => {});

  return (<>
      {type === 'select' 
        ? <Select 
              name="categories" ref={ref}
              styles={multiRemoveStyle} theme={selectTheme}
              options={options} isMulti={isMulti}
              defaultValue={defaultValue} onChange={onChange}
              required={required} disabled={disabled}/>
        : type === 'timespan' 
            ? <TimeSpanInput 
                  name={name} ref={ref} 
                  defaultValue={defaultValue} onChange={onChange} 
                  required={required} disabled={disabled} />
        : type === 'textarea' 
            ? <textarea
                  name={name} ref={ref} 
                  defaultValue={defaultValue} onChange={onChange} >
              </textarea>  
        : <input 
            type={type} name={name} ref={ref} 
            defaultValue={defaultValue} onChange={onChange}
            required={required} disabled={disabled} />
      }
      <label htmlFor={name}>{label}</label>
    </>
  )
})
