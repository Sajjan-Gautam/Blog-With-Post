import {NavLink} from 'react-router-dom';
function Header()
{
    const navClass = ({ isActive }) =>
  `inline-block text-base transition-all text-xl px-4 py-2 outline-none rounded-xl duration-200 ${
    isActive
      ? "bg-[#A88E52] text-white "
      : "text-[#332211] hover:text-[#A68A51]"
  }`;
    return(
        <header className=' bg-[#FBF9F4]'>
            <nav className=' mx-auto w-full flex items-center justify-between px-10 py-3 '>
                <div className='text-stone-900 text-2xl font-semibold'>BLOG CENTRAL</div>
                <ul className='flex gap-10'>
                    <li>
                        <NavLink to="/" className={navClass}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/blog" className={navClass}>Blog</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
export default Header;