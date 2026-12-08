// File added by Jess

import styled from "styled-components";

const displayFont = '"Mouse Memoirs", "Arial Narrow", sans-serif';

// Share the base layout and button styles across the three post pages.
const StyledPostScreen = styled.main`
    box-sizing: border-box;
    min-height: 100vh;
    padding: 2.5rem 5% 3rem;
    color: #111;
    background: #e7faff;
    font-family: Arial, sans-serif;

    .button {
        display: inline-block;
        border: 0;
        padding: 0.55em 1.1em;
        background: #d9d9d9;
        color: inherit;
        font-family: ${displayFont};
        font-size: 2rem;
        text-decoration: none;
        cursor: pointer;
    }

    .button:hover {
        background: #ccc;
    }

    .button:disabled {
        opacity: 0.65;
        cursor: wait;
    }
    
    .detail p{
        margin-top: 12px;
    }
    
    .detail .button{
        margin-top: 12px;
        margin-right: 12px;
    }
`;

export const StyledHomeScreen = styled(StyledPostScreen)`
    .feedHeader {
        position: relative;
        text-align: center;
    }

    .feedHeader h1,
    .searchRow label,
    .tagBar button,
    .tagBarLabel,
    & > p {
        font-family: ${displayFont};
    }

    .feedHeader h1 {
        margin: 0 0 2.5rem;
        font-size: 6rem;
        font-weight: normal;
    }

    .createLink {
        position: absolute;
        top: 0;
        right: 0;
    }

    .searchRow,
    .searchBox,
    .tagBar {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .searchRow label,
    .searchBox,
    .tagBar {
        background: #d9d9d9;
    }

    .searchRow label {
        padding: 0.55rem 1rem;
        width: 25%;
        font-size: 2.5rem;
    }

    .searchBox {
        flex: 1;
        min-width: 0;
        padding: 0.65rem 1rem;
        font-size: 1.5rem;
    }

    .searchBox input {
        box-sizing: border-box;
        min-width: 0;
        width: 100%;
        padding: 0.35rem;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
    }

    .tagBar {
        flex-wrap: wrap;
        width: 80%;
        box-sizing: border-box;
        margin: 2rem auto 0;
        padding: 0.75rem 1.25rem;
    }

    .tagBarLabel {
        font-size: 1.6rem;
    }

    .tagBar button {
        max-width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        font-size: 1.6rem;
        overflow-wrap: anywhere;
        cursor: pointer;
    }

    .tagBar button:hover,
    .tagBar button[aria-pressed="true"] {
        text-decoration: underline;
    }

    @media (max-width: 1000px) {
        .feedHeader h1 {
            font-size: 4rem;
            margin-bottom: 1rem;
        }

        .createLink {
            position: static;
        }

        .searchRow {
            margin-top: 1.5rem;
        }

        .searchRow label {
            width: auto;
        }

        .tagBar {
            width: 100%;
        }
    }

    @media (max-width: 500px) {
        .searchRow {
            flex-direction: column;
            align-items: stretch;
        }
    }
`;

export const StyledCreatePostScreen = styled(StyledPostScreen)`
    padding-top: 4rem;
    background: #eaf9fe;
    font-family: ${displayFont};

    .formPanel {
        box-sizing: border-box;
        width: 82%;
        max-width: 70rem;
        margin: 0 auto;
        padding: 2.4rem 7%;
        background: #d9d9d9;
    }

    .field {
        display: block;
        box-sizing: border-box;
        width: 100%;
        margin: 0 0 1rem;
        padding: 1rem 1.5rem;
        border: 0;
        background: white;
        color: inherit;
        font: inherit;
        font-size: 1.6rem;
    }

    .field::placeholder,
    .formPanel [id="post-tag-hint"] {
        font-family: ${displayFont};
    }

    .field::placeholder {
        color: #111;
        opacity: 1;
    }

    .titleField {
        min-height: 7rem;
        font-size: 3.2rem;
    }

    .contentField {
        min-height: 13.5rem;
        font-size: 2rem;
        resize: vertical;
    }

    .formPanel p {
        margin: 0.5rem 0 0;
    }

    .formError {
        color: #c90000;
    }

    .formActions {
        position: relative;
        text-align: center;
        margin-top: 2rem;
    }

    .submitButton {
        font-size: 3rem;
    }

    .profileLink {
        position: absolute;
        right: 0;
        bottom: 0;
    }

    @media (max-width: 1000px) {
        .formPanel {
            width: 100%;
        }

        .profileLink {
            position: static;
        }

        .formActions .profileLink {
            margin-left: 1rem;
        }
    }

    @media (max-width: 500px) {
        .formActions .profileLink {
            display: table;
            margin: 1rem auto 0;
        }
    }
`;

export const StyledPostViewScreen = styled(StyledPostScreen)`
    .detail {
        box-sizing: border-box;
        max-width: 62rem;
        margin: 2rem auto 0;
        padding: 1.5rem;
        background: #d9d9d9;
        overflow-wrap: anywhere;
    }

    .detail h1 {
        margin: 0;
        font-family: ${displayFont};
        font-size: 3rem;
        font-weight: normal;
    }

    .postContent {
        padding: 1.25rem;
        background: white;
        line-height: 1.6;
        white-space: pre-wrap;
    }
`;