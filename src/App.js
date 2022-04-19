import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Button } from 'antd';
import 'antd/dist/antd.less'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/hey"
          element={<Button>Pressed</Button>}
        />
      </Routes>
    </Router>
  );
}

export default App;
