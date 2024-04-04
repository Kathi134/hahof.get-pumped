import Select from 'react-select'
import TimeSpanInput from './TimeSpanInput'
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import { forwardRef } from 'react';

export default forwardRef(function Input({ 
  name, label, type, 
  defaultValue, required, onValidation, disabled,
  isMulti, options, onChange,
  time, setTime
}, ref) {
  onChange = onChange ?? (() => {});

  function validate(e) {
    if(required) {
        const value = e.target.value
        const error = {
            'name': (!value || value.length === 0)
        }[e.target.name] ?? false;
        if(error) {
            e.target.classList.add('error');
        } else {
            e.target.classList.remove('error');
        }
        onValidation(ref, error);
    }
  }

  return (<>
      {type === 'select' 
        ? <Select 
              name="categories" ref={ref}
              styles={multiRemoveStyle} theme={selectTheme} isMulti={isMulti}
              options={options} defaultValue={defaultValue}
              onChange={onChange} onBlur={validate}/>
        : type === 'timespan' 
            ? <TimeSpanInput time={time} setParentTime={setTime} onBlur={validate} disabled={disabled}/>
        : type === 'textarea' 
            ? <textarea name={name} ref={ref} defaultValue={defaultValue} onChange={onChange} onBlur={validate}></textarea>  
        : <input type={type} name={name} ref={ref} defaultValue={defaultValue} onChange={onChange} onBlur={validate}/>
      }
      <label htmlFor={name}>{label}</label>
    </>
  )
})
