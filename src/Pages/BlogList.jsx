import blogPosts from "../Data/blogpost";
import { Link } from "react-router-dom";
function BlogList()
{
    return(
        <section className="w-full bg-[#F4EDE2] flex-1">
            <div className="grid grid-cols-2 gap-6  w-full p-4 sm:grid-cols-3  md:grid-cols-4">
                {blogPosts.map((blog)=>(
                    <Link to={`/blog/${blog.slug}`} key={blog.id}>
                      <div className="flex flex-col h-full shadow-md gap-2 p-3 cursor-pointer bg-white rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <img src={blog.imageUrl} className="h-48 w-full object-cover rounded-2xl"></img>
                        <p className="font-bold text-xl line-clamp-1">{blog.title}</p>
                        <p className="text-sm text-neutral-500">{blog.date}</p>
                        <div className="line-clamp-3 font-semibold text-base text-neutral-600">{blog.excerpt}</div>
                        <p className="font-bold text-stone-800">{blog.author}</p>
                    </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}
export default BlogList;