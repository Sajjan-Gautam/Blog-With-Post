import { Outlet } from "react-router-dom";

function BlogLayout() {
  return (
    <section className="w-full bg-[#F4EDE2] flex-1 flex">
      <Outlet />
    </section>
  );
}

export default BlogLayout;