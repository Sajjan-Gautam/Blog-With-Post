import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import BlogList from "./Pages/BlogList";
import BlogLayout from "./Pages/BlogLayout";
import BlogDetail from "./Pages/BlogDetail";
function App()
{
  return(
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header/>
        <main className="flex-1 flex">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/blog" element={<BlogLayout/>}>
                <Route index element={<BlogList/>}/>
                <Route path=":slug" element={<BlogDetail />} />
            </Route>
            <Route path="*" element={<NotFound/>}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
export default App;