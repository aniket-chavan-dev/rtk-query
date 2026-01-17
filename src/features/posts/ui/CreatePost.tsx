import { createPost } from "../api";
import "../css/createPost.css";
import { useMutation } from "@tanstack/react-query";
import {type PostResponse } from "../api";
import { useState } from "react";

function CreatePost() {

    const [title,setTitle] = useState<string>("");
    const [body,setBody] = useState<string>("");

    const mutation = useMutation({
        mutationFn : (post : PostResponse) => createPost(post)
    });

    const handleSubmit = () => {
        const post = {
            title,
            body
        }
        mutation.mutate(post)
    }

    if(mutation.isPending) {
        return <h2>Creating Post...</h2>
    }

    if(mutation.isError) {
        return <h2>Error occured : {(mutation.error as Error).message}</h2>
    }

    if(mutation.isSuccess) {
        return (
            <div>
                <h2>Post Created Successfully!</h2>
                <p>Post ID: {mutation.data.id}</p>
                <p>Title: {mutation.data.title}</p>
                <p>Body: {mutation.data.body}</p>
            </div>
        )
    }

  return (
    <div id='postForm'>
       
        <form>
            <label htmlFor="title">
                Title
            </label>
            <input type="text" name="title" id="title" onChange={(e) => setTitle(e.target.value)} />

            <label htmlFor="body">
                Body
            </label>
            <input type="text" name="body" id="body" onChange={(e) => setBody(e.target.value)} />

            <button type='button' id="submit" onClick={handleSubmit}>
                Create
            </button>
        </form>
    </div>
  )
}

export default CreatePost;