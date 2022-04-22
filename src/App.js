import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import 'antd/dist/antd.less'; 
import Layout from "./Components/Layout";
import Classes from "./Pages/Classes/Classes";
import ClassDetails from "./Pages/Classes/ClassDetails";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route exact path="/classes" 
            element={<Classes />}
          />
          <Route exact path="/classes/:id" element={<ClassDetails />}/>
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
