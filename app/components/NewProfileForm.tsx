"use client"

import {useState} from "react";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";
import createNewProfile from "@/lib/createNewProfile";


// form styling
const FormStyled = styled.form`
    display: flex;
    flex-direction: column;
    width: 80%;
    margin: 3% auto;
    
`

const InputContainer = styled.div`
    margin: 2%;
`

const InputStyled = styled.input`
    background-color: #FFDADA;
`

const TextAreaStyled = styled.textarea`
    max-width: 80vw;
`

// profile preview styling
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
    const [bio, setBio] = useState("");

    function submitProfile(){
        createNewProfile(username, picture, bio).then((result) => {
            if (result.error !== undefined) {
                console.log(result.error)
                return;
            }
        }).catch(() => ("Could not save your profile. Try again."))
    }

    return (

        <>
            {/*form*/}
            <FormStyled onSubmit = {(e) => {
                e.preventDefault();
                submitProfile();
            }}>
                {/*
                    i referenced the react docs for this feature
                    https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable
                */}


                {/*input username*/}
                <InputContainer>
                    <label htmlFor="username">Enter a <strong>unique</strong> username: </label>
                    <InputStyled
                        type="text"
                        name="username"
                        value = {username}
                        placeholder = "HappyCat67"
                        onChange = {(e) => setUsername(e.target.value)}
                    />
                </InputContainer>

                {/* image address of a photo */}
                <InputContainer>
                    <label htmlFor="picture">Enter an image address: </label>
                    <InputStyled
                        type="text"
                        name="picture"
                        value = {picture}
                        placeholder = "https://media.tenor.com/lfDATg4Bhc0AAAAM/happy-cat.gif"
                        onChange = {(e) => setPicture(e.target.value)}
                    />
                </InputContainer>

                <InputContainer>
                    <label htmlFor="bio">Enter bio: </label>
                    <TextAreaStyled
                        name = "bio"
                        value = {bio}
                        placeholder = "Enter a bio (optional)"
                        onChange = {(e) => setBio(e.target.value)}
                    ></TextAreaStyled>
                </InputContainer>

                {/*submit button*/}
                <button type="submit" value="Submit">Submit</button>
            </FormStyled>


            {/*profile*/}
            <TwoColLayout>
                <TextCol>
                    {
                        (username!=="" ?
                                <h2>{username}'s profile</h2>
                                :
                                <h2>Your Username</h2>
                        )
                    }

                    {
                        (bio !== "" ?
                            <p>{bio}</p>
                                :
                            <p>Welcome to your profile</p>
                        )
                    }
                </TextCol>

                <ImgCol>
                    {
                        (picture!=="" ?
                            <ImgStyled src = {picture} alt = {`${username}'s profile picture`} />
                                :
                            <ImgStyled src = "https://mavsocial.com/wp-content/uploads/2020/05/freelance-social-media-manager-cat-typing-gif.gif" alt = "cat vigourously typing on a laptop" />
                        )
                    }
                </ImgCol>

            </TwoColLayout>
        </>


    );
}
