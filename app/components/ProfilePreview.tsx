//this is the static profile page that everyone's page is based off of

// "use client" - only needs this if i am using a react hook

import {ProfileProps} from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";
import PostPreview from "@/app/components/PostPreview";
// import {useState} from "react";

const TwoColStyled = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    text-align: center;
    margin: 3%;
`;

const H3Styled = styled.h3`
    margin-top: 2%;
    font: calc(2px + 1.5vw);
`

// profile pic styling
const PicContainer = styled.div`
    width: 30%;
    margin: 3%;
`;

const ImgStyled = styled.img `
    max-width: 20vw;
    border-radius: 50px;
`;

// profile info styling
const InfoContainer = styled.div`
    width: 70%;
    text-align: left;
    //margin: auto;
`;

// username styling
const UsernameStyled = styled.h2`
    border: solid 2px #FFDADA;
    background-color: #FFDADA;
    height: 8vh;
`;

// tags styling
const TagsContainer = styled.ul`
    display: flex;
    //flex-flow tutorial: https://www.w3schools.com/cssref/css3_pr_flex-flow.php
    flex-flow: column wrap;

    border: solid 2px #FFDADA;
    background-color: #FFDADA;
    
    padding-left: 0;
    list-style: none;
    height: 15vh;
`

const TagsStyled = styled.li`
    margin: 0.5%;
`

// posts
const PostsStyled = styled.div`
    display: flex;
    flex-flow: row wrap;
    margin: 2%;
    width: 33vw;
`

export default function ProfilePage({ user }: { user: ProfileProps }){

    return(
        <>
            {/* username and photo */}
            <TwoColStyled>

                {/* profile pic */}
                <PicContainer>
                    <ImgStyled src = {user.picture} alt = {`${user.username}'s profile picture`}/>
                </PicContainer>

                {/* profile information */}
                <InfoContainer>
                    {/*username*/}
                    <H3Styled>Username</H3Styled>
                    <UsernameStyled>{user.username}</UsernameStyled>

                    {/* followed tags */}
                    <H3Styled>Liked Tags</H3Styled>
                    <TagsContainer>
                        {
                            user.liked_tags.map((tag: string) => (
                                <TagsStyled key = {tag}>#{tag} </TagsStyled>
                            ))
                        }
                    </TagsContainer>

                </InfoContainer>

            </TwoColStyled>

            {/* user's posts */}
            <div>
                {
                    user.posts.map((post: PostProps) => (
                        <PostsStyled key = {post.id}>
                            <PostPreview post={post} />
                        </PostsStyled>
                    ))
                }
            </div>
        </>
    )
}