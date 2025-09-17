import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Sidebar from './components/sidebar/index';
import Header from './components/header/index';

import Dashboard from './page/dashBoard/index';
import UsersPage from './page/users/index';
import ContentManagement from './page/contentManagement/index';
import InvoicesPage from './page/invoices/index';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 flex">
        <Sidebar open={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className="flex-1 flex flex-col">
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <main className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/content" element={<ContentManagement />} />
              <Route path="/invoices" element={<InvoicesPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
