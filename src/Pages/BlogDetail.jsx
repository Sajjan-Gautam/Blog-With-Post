import blogPosts from "../Data/blogpost";
import {Link,useParams,useNavigate} from "react-router-dom";
import NotFound from "./NotFound";
function BlogDetail()
{
    const {slug} = useParams();
    const navigate=useNavigate();
    const blog =blogPosts.find((blog)=>blog.slug===slug);
    if(!blog)
    {
        return <NotFound/>
    } 
    return(
        <section className="mt-10 min-h-screen py-4">
            <div className="w-4/5 md:w-3/5 mx-auto p-8  bg-white flex flex-col gap-4 rounded-xl ">
                <div className="text-center text-2xl font-bold md:text-4xl">{blog.title}</div>
                <img src={blog.imageUrl} className="w-full h-48 rounded-2xl md:h-72"/>
                <div className="flex gap-4 items-center md:justify-between">
                   <div className="font-bold text-stone-800 text-xl">{blog.author}</div>
                   <div className="text-sm text-neutral-500">{blog.date}</div>
                </div>
                <div className="space-y-6 text-lg leading-6 text-stone-950 font-medium">
                   {blog.content.split("\n\n").map((paragraph, index) => (
                   <p key={index}>{paragraph}</p>
                    ))}
                </div>
                <div className="flex justify-center">
                     <button
                  onClick={() => navigate(-1)}
                    className="px-6 py-3 rounded-2xl font-semibold bg-[#A68A51] text-white cursor-pointer shadow-md transition-all duration-200 hover:bg-[#917743] hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgba(66,53,43,0.2),0_4px_6px_-2px_rgba(66,53,43,0.1)]"
                  >
                  Go Back
                   </button>
                </div>
            </div>
        </section>
    )
}
export default BlogDetail;