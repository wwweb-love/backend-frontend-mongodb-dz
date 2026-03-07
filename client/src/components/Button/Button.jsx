import styled from "styled-components"

const ButtonContainer = ({className, children, onClick, disabled=""}) => {
    return <button disabled={disabled} className={className} onClick={onClick}>{children}</button>
}


export const Button = styled(ButtonContainer)`
`