
export interface PostResponse {
    userId? : number;
    id? : number;
    title : string;
    body : string;
}

const POST_URL : string = "https://jsonplaceholder.typicode.com/posts";

export async function createPost(post : PostResponse) : Promise<PostResponse> {
    const response = await fetch(POST_URL,{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(post)
    });

    if(response.status !== 201) {
        throw new Error("error occured Something went Wrong");
    }

    return await response.json();
}