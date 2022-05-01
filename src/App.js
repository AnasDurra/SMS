import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import 'antd/dist/antd.less'; 
import Layout from "./Components/Layout";
import Classes from "./Pages/Classes/Classes";
import ClassDetails from "./Pages/Classes/ClassDetails";
import Students from "./Pages/Students/Students";
import StudentDetails from "./Pages/Students/StudentDetails";
import StudentEdit from "./Pages/Students/StudentEdit";
import StudentCreate from "./Pages/Students/StudentCreate";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route exact path="/classes" element={<Classes />} />
          <Route exact path="/classes/:id" element={<ClassDetails />}/>
          <Route exact path="/students" element={<Students />}/>
          <Route exact path="/students/:id" element={<StudentDetails />}/>
          <Route exact path="/student/:id/edit" element={<StudentEdit />} />
          <Route exact path="/student/create" element={<StudentCreate />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
