//created by wynn

import { createGlobalStyle } from 'styled-components';


const GlobalStyle = createGlobalStyle`
    *{
        box-sizing: border-box;
        margin: 0;
    }
    
    body{
        background-color: #e7faff;
    }
    
`

export default function GlobalStyles() {
    return (
        <>
            <GlobalStyle />
        </>
    )
}