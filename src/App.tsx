import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TopNav, Footer } from './components/Navigation';
import Home from './pages/Home';
import SearchJobs from './pages/SearchJobs';
import JobDetail from './pages/JobDetail';
import PostJob from './pages/PostJob';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Auth from './pages/Auth';
import JobDone from './pages/JobDone';
import ConfirmApply from './pages/ConfirmApply';
import OfferPrice from './pages/OfferPrice';
import Chat from './pages/Chat';
import Payment from './pages/Payment';
import JobStatus from './pages/JobStatus';

export default function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchJobs />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/post" element={<PostJob />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/apply/:id" element={<ConfirmApply />} />
        <Route path="/offer/:id" element={<OfferPrice />} />
        <Route path="/chat/:id" element={<Chat />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/status/:id" element={<JobStatus />} />
        <Route path="/done/:id" element={<JobDone />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
