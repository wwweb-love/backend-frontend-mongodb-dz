import styled from "styled-components"

const ButtonContainer = ({className, children, onClick}) => {
    return <button className={className} onClick={onClick}>{children}</button>
}


export const Button = styled(ButtonContainer)`

`