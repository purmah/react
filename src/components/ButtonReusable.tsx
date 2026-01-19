interface Props{
    children: string
    color?: string
    onclick:() => void
}
const ButtonReusable= ({children,onclick, color}:Props)=>{
    return (
        <div>
            <button type="button" className={'btn-btn' + color} onClick={onclick}>{children}</button>
        </div>
    )
}
export default ButtonReusable;