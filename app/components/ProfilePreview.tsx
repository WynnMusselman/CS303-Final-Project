//component created by wynn

//this is the static profile page that everyone's page is based off of

// "use client" - only needs this if i am using a react hook

import {ProfileProps} from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";
import {
    BioStyled, H3Styled, ImgStyled,
    InfoContainer,
    PicContainer, PostsStyled, PostStyled, TagsContainer, TagsStyled,
    TwoColStyled,
    UsernameStyled
} from "@/app/components/styles/ProfileStyles";
import PostPreview from "@/app/components/PostPreview";
// import {useState} from "react";

//title
const PageTitle = styled.h2`
    font: calc(3px + 3vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    text-align: center;
    margin: 2%;
`


export default function ProfilePage({ user }: { user: ProfileProps }){

    return(
        <>

            <PageTitle>{user.username}</PageTitle>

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
                    <UsernameStyled>@{user.username}</UsernameStyled>

                    {/*bio*/}
                    <H3Styled>Bio</H3Styled>
                    <BioStyled>{user.bio}</BioStyled>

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
            <PostsStyled>
                {
                    //reverse posts array first so that newest posts are first
                    user.posts.toReversed().map((post: PostProps) => (
                        <PostStyled key = {post.id}>
                            <PostPreview post={post} selectedTag="" />
                        </PostStyled>
                    ))
                }
            </PostsStyled>
        </>
    )
}