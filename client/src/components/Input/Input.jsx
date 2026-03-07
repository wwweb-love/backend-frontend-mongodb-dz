import styled from "styled-components"

const InputContainer = ({className, value, onChange, ...props}) => {
    
    return (
        <input className={className} type="text" value={value} onChange={onChange} />
    )
}

export const Input = styled(InputContainer)`
    font-size: 18px;
    padding: 5px 10px;

    border: ${({isTrueAnswer = ""}) => isTrueAnswer ? "3px solid green" : "1px solid black"}
`