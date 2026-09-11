import { Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Category from "./pages/Category";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Resume from "./pages/Resume";

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/resume" element={<Resume/>}/><Route path="/devops" element={<Category name="DevOps"/>}/><Route path="/cli" element={<Category name="CLI"/>}/><Route path="/cloud" element={<Category name="Cloud"/>}/><Route path="/dev" element={<Category name="Dev"/>}/><Route path="/blogs" element={<Category name="Blogs"/>}/><Route path="*" element={<Home/>}/></Routes>;
}
