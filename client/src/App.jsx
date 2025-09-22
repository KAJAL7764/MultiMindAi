import './App.css'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Layout from './pages/Layout';
import WriteArticle from './pages/WriteArticle';
import Community from './pages/Community';
import Dashboard from './pages/Dashboard';
import GenerateImages from './pages/GenerateImages';
import RemoveBg from './pages/RemoveBg';
import RemoveOb from './pages/RemoveOb';
import ReviewResume from './pages/ReviewResume' ;
import BlogTitle from './pages/BlogTitle';
import { useAuth } from '@clerk/clerk-react';
import { useEffect } from 'react';

function App() {
  

  const { getToken } = useAuth();

  useEffect(() => {
    getToken().then((token) => {
      // Use the token to make API calls
      console.log("Token retrieved:", token);
    });
  }, [getToken]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
    <Route index element={<Dashboard />} />
    <Route path="write-article" element={<WriteArticle />} />
    <Route path="blog-title" element={<BlogTitle />} />
 


        <Route path="/ai/generate-images" element={<GenerateImages />} />
        <Route path="/ai/remove-bg" element={<RemoveBg />} />
        <Route path="/ai/remove-objects" element={<RemoveOb />} />
        <Route path="/ai/review-resume" element={<ReviewResume />} />
        <Route path="/ai/community" element={<Community />} />
 </Route>
      </Routes>
    </>
  )
}

export default App
