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
import Parents from "./Pages/Parents/Parents";
import ParentDetails from "./Pages/Parents/ParentDetails";
import Classrooms from "./Pages/Classrooms/Classrooms";
import Subjects from "./Pages/Subjects/Subjects";
import Teachers from "./Pages/Teachers/Teachers";
import TeacherDetails from "./Pages/Teachers/TeacherDetails";
import TeacherCreate from "./Pages/Teachers/TeacherCreate";
import TeacherEdit from "./Pages/Teachers/TeacherEdit";
import ClassroomsDetails from "./Pages/Classrooms/ClassroomsDetails";
import ClassroomCreate from "./Pages/Classrooms/ClassroomCreate";
import ClassroomEdit from "./Pages/Classrooms/ClassroomEdit";
import Admins from "./Pages/Admins/Admins";
import AdminCreate from "./Pages/Admins/AdminCreate";
import AdminEdit from "./Pages/Admins/AdminEdit";
import LogIn from "./Pages/LogIn/LogIn";

import { connect } from "react-redux";
import * as userAction from './redux/user/actions';
import Cale from "./Pages/Events/Calendar";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route exact path="/login" element={<LogIn />} />
          <Route exact path="/subjects" element={<Subjects />} />
          <Route exact path="/subjects" element={<Subjects />} />
          <Route exact path="/classes" element={<Classes />} />
          <Route exact path="/classes/:id" element={<ClassDetails />}/>
          <Route exact path="/students" element={<Students />}/>
          <Route exact path="/students/:id" element={<StudentDetails />}/>
          <Route exact path="/student/:id/edit" element={<StudentEdit />} />
          <Route exact path="/student/create" element={<StudentCreate />} />
          <Route exact path="/parents" element={<Parents />} />
          <Route exact path="/parents/:id" element={<ParentDetails />} />
          <Route exact path="/teachers" element={<Teachers />} />
          <Route exact path="/teachers/:id" element={<TeacherDetails />}/>
          <Route exact path="/teacher/create" element={<TeacherCreate />} />
          <Route exact path="/teacher/:id/edit" element={<TeacherEdit />} />
          <Route exact path="/classrooms" element={<Classrooms />} />
          <Route exact path="/classrooms/:id" element={<ClassroomsDetails />} />
          <Route exact path="/classroom/create" element={<ClassroomCreate />} /> 
          <Route exact path="/classroom/:id/edit" element={<ClassroomEdit />} />
          <Route exact path="/admins" element={<Admins />} />
          <Route exact path="/admin/create" element={<AdminCreate />} />
          <Route exact path="/admin/:id/edit" element={<AdminEdit />} />
          <Route exact path="/" element={<Cale />} />
        </Routes>
      </Layout>
    </Router>
  );
}

const mapStateToProps = state => {
  return {
    user: state.userReducer.user,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    // getStudents: () => {
    //   dispatch(
    //     actions.getStudents()
    //   )
    // },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(App);
