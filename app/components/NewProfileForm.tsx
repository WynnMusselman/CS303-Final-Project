// component created by Wynn

"use client"

import {useState} from "react";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";
import createNewProfile from "@/lib/createNewProfile";
import {
    BioStyled, ImgStyled,
    InfoContainer,
    PicContainer,
    TwoColStyled,
    UsernameStyled
} from "@/app/components/styles/ProfileStyles";


//title
const PageTitle = styled.h2`
    font: calc(3px + 3vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    text-align: center;
    margin: 2%;
`

// form styling
const FormStyled = styled.form`
    display: flex;
    flex-direction: column;
    
    width: 80%;
    margin: 2% auto;

    border: 5px outset #7392de;
    border-radius: 20px;
    background-color: #e3ecf3;

    padding: 3%;
`

const InputContainer = styled.div`
    margin: 2%;
    display: flex;
    flex-direction: column;
`

const LabelStyled = styled.label`
    font: calc(4px + 1.2vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    letter-spacing: 1px; //font made text too squished and hard to read, this increase space b/w text
    margin: 1%;
`


const InputStyled = styled.input`
    font: calc(2px + 1.2vw) Monospace, "Arial Narrow", sans-serif;

    border: dotted 4px #FFCB56;
    background-color: #FFEDB9;

    &::placeholder {
        color: #535985;
    }
`

const TextAreaStyled = styled.textarea`
    resize: vertical; // https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/resize - can only be resized vertically, not horizontally

    border: dotted 4px #FFCB56;
    background-color: #FFEDB9;

    font: calc(2px + 1.2vw) Monospace, "Arial Narrow", sans-serif;
    
    &::placeholder {
        color: #535985;
    }
`

const ButtonStyled = styled.button`
    font: calc(2px + 2vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    padding: 1%;
    margin: 1%;
    width: 20%;
    background-color: #FFDADA;
    border: 3px outset #eca6a6;
    border-radius: 20px;

    //https://www.w3schools.com/cssref/css3_pr_align-self.php
    //align self if used for a singular element in a flexbox
    align-self: center;

    &:hover {
        background-color: #fac9c9;
        border-color: #df8d8d;
    }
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
            <title>Create Profile</title>

            <PageTitle>Create Profile</PageTitle>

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
                    <LabelStyled htmlFor="username">Enter a <strong>unique</strong> username: </LabelStyled>
                    <InputStyled
                        type="text"
                        name="username"
                        value = {username}
                        placeholder = "username here"
                        onChange = {(e) => setUsername(e.target.value)}
                    />
                </InputContainer>

                {/* image address of a photo */}
                <InputContainer>
                    <LabelStyled htmlFor="picture">Enter an image address: </LabelStyled>
                    <InputStyled
                        type="text"
                        name="picture"
                        value = {picture}
                        placeholder = "image address here"
                        onChange = {(e) => setPicture(e.target.value)}
                    />
                </InputContainer>

                <InputContainer>
                    <LabelStyled htmlFor="bio">Enter bio: </LabelStyled>
                    <TextAreaStyled
                        name = "bio"
                        value = {bio}
                        placeholder = "bio here (optional)"
                        onChange = {(e) => setBio(e.target.value)}
                    ></TextAreaStyled>
                </InputContainer>

                {/*submit button*/}
                <ButtonStyled type="submit" value="Submit">Submit</ButtonStyled>
            </FormStyled>


            {/*profile*/}
            <TwoColStyled>
                <InfoContainer>
                    {
                        (username!=="" ?
                                <UsernameStyled>{username}'s profile</UsernameStyled>
                                :
                                <UsernameStyled>Your Username</UsernameStyled>
                        )
                    }

                    {
                        (bio !== "" ?
                            <BioStyled>{bio}</BioStyled>
                                :
                            <BioStyled>Welcome to your profile</BioStyled>
                        )
                    }
                </InfoContainer>

                <PicContainer>
                    {
                        (picture!=="" ?
                            <ImgStyled src = {picture} alt = {`${username}'s profile picture`} />
                                :
                            <ImgStyled src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXw_APVWoHQ98L5imZ1Rk3r0j3Y-RDmxerOp0mdJIbbsBKCCVoennkogU&s=10" alt = "cat sticking out tongue" />
                        )
                    }
                </PicContainer>

            </TwoColStyled>
        </>


    );
}
