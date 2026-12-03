"use client"

import {useState} from "react";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";

const TwoColLayout = styled.div`
    display: flex;
    flex-direction: row;
    margin: 3%;
    width: 100%;
`;

const TextCol = styled.div`
    width: 60%;
`;

const ImgCol = styled.div`
    width: 40%;
    //max-width: 40vw;
`;

const ImgStyled = styled.img`
    max-width: 40vw;
    border-radius: 20px;
`

export default function NewProfileForm() {
    const [username, setUsername] = useState("");
    const [picture, setPicture] = useState("");

    return (
        <>
            <form>
                {/*
                    i referenced the react docs for this feature
                    https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable
                */}


                {/*input username*/}
                <label htmlFor="username">Enter a unique username: </label>
                <input
                    type="text"
                    name="username"
                    value = {username}
                    placeholder = "HappyCat67"
                    onChange = {(e) => setUsername(e.target.value)}
                />

                {/* image address of a photo */}
                <label htmlFor="picture">Enter an image address: </label>
                <input
                    type="text"
                    name="picture"
                    value = {picture}
                    placeholder = "https://media.tenor.com/lfDATg4Bhc0AAAAM/happy-cat.gif"
                    onChange = {(e) => setPicture(e.target.value)}
                />

                {/*submit button*/}
                <button type="submit" value="Submit">Submit</button>
            </form>

            <TwoColLayout>
                <TextCol>
                    <h2>{username}'s profile</h2>
                </TextCol>

                <ImgCol>
                    <ImgStyled src = {picture} alt = {`${username}'s profile picture`} />
                </ImgCol>

            </TwoColLayout>
        </>


    );
}
