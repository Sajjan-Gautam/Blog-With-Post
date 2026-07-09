import { Link } from "react-router-dom";
function Home()
{
    return(
        <section className="w-full bg-[#F4EDE2] flex-1">
            <div className="max-w-5xl w-full mx-auto px-6 pt-24 text-center  md:pt-32    ">
                <div className="text-3xl text-[#2B1C0C] font-extrabold md:text-5xl">Welcome To The Blog</div>
                 <p className="text-xl text-[#4A3E31]  mt-4">Explore insightful articles on design, technology, and creativity. Learn from our experts and join our community. There is always something new to discover. We hope you find inspiration, practical advice, and a welcoming community here.</p>
                 <Link to="/blog"className=" inline-block mt-6 px-6 py-3 rounded-2xl font-semibold bg-[#A68A51] text-white cursor-pointer shadow-md
                  transtion-all duration-200 hover:bg-[#917743] hover:-translate-y-1
                  hover:hover:shadow-[0_10px_20px_-5px_rgba(66,53,43,0.2),0_4px_6px_-2px_rgba(66,53,43,0.1)]
                 ">Blog Section</Link>
            </div>
        </section>
    )
} 
export default Home;