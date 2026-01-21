import { link } from "fs";
import { PostResponse } from "../../lib/types/posts";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import fetchPost from "@/lib/data/fetchPost";
import Cards from "@/components/Cards";



export default async function DashbordPage() {

    const posts = await fetchPost();

    return(
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
            {
                posts.map((post, index) => (
                    
                        <Link 
                            key={index}
                            href={`/dashbord/blog/${post.id}`}>
                            <Cards
                                key={post.id}
                                userId={post.userId}
                                id={post.id}
                                title={post.title}
                                body={post.body}
                            />
                        </Link>
                    
                ))
            }
            
        </div>
        
    )
}