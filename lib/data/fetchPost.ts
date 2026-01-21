import { PostResponse } from "../types/posts";

const BASE_API= process.env.NEXT_PUBLIC_API_URL;

export default async function fetchPost(){
    //fetch data is a build in function that returns function as a promise(pending fullfilled or rejected)
    const data = await fetch(`${BASE_API}posts`)
    //convert data from 'a promise' to 'json' so we can use it for rendering
    const posts:PostResponse[] = await data.json();

    return posts;
}