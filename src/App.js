import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ArticleDetail from './components/ArticleDetail';
import CategoryPage from './components/CategoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/star" element={<CategoryPage category="star" />} />
            <Route path="/cine" element={<CategoryPage category="cine" />} />
            <Route path="/musik" element={<CategoryPage category="musik" />} />
            <Route path="/beauty-fashion" element={<CategoryPage category="beauty-fashion" />} />
            <Route path="/doi-song" element={<CategoryPage category="doi-song" />} />
            <Route path="/money-z" element={<CategoryPage category="money-z" />} />
            <Route path="/xa-hoi" element={<CategoryPage category="xa-hoi" />} />
            <Route path="/suc-khoe" element={<CategoryPage category="suc-khoe" />} />
            <Route path="/tek-life" element={<CategoryPage category="tek-life" />} />
            <Route path="/hoc-duong" element={<CategoryPage category="hoc-duong" />} />
            <Route path="/xem-mua-luon" element={<CategoryPage category="xem-mua-luon" />} />
            <Route path="/the-gioi-do-day" element={<CategoryPage category="the-gioi-do-day" />} />
            <Route path="/sport" element={<CategoryPage category="sport" />} />
            <Route path="/xem-an-choi" element={<CategoryPage category="xem-an-choi" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
