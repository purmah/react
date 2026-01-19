import { useState } from "react"

const Button =() => {
    const[value, setValue] = useState(0)
    const handleClick = () => {
        setValue(value+1)
        
    }
    return (
        <>
            <button onClick={handleClick}>Click: {value}</button>
            
        </>
    )
}
export default Button