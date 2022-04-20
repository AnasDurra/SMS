import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Button } from 'antd';
import 'antd/dist/antd.less'; 
import Layout from "./Components/Layout";
import BasicLayout from "./Components/Layout";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route exact path="/hey"
            element={<Button>Pressed</Button>}
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
