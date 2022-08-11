import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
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
import TeacherHome from "./Pages/TeacherPanel/TeacherHome";
import TeacherPanel from "./Pages/TeacherPanel/TeacherPanel";
import TeacherClassroomDetails from "./Pages/TeacherPanel/TeacherClassroomDetails";

import Assignments from "./Pages/TeacherPanel/TeacherAssignments/Assignments";
import AssignmentCreate from "./Pages/TeacherPanel/TeacherAssignments/AssignmentCreate";
import AssignmentEdit from "./Pages/TeacherPanel/TeacherAssignments/AssignmentEdit";

import { connect } from "react-redux";
import Cale from "./Pages/Events/Calendar";
import Schedule from "./Pages/Schedule/Schedule";
import EditSchedule from "./Pages/Schedule/EditSchedule";
import Absents from "./Pages/Absents/Absents";
import ClassroomAbsents from "./Pages/Absents/ClassroomAbsents";
import Categoreis from "./Pages/Library/Categories";
import CategoryDetails from "./Pages/Library/CategoryDetails";
import Books from "./Pages/Library/Books";
import BookAdd from "./Pages/Library/BookAdd";
import BookEdit from "./Pages/Library/BookEdit";
import Buses from "./Pages/Buses/Buses";
import BusCreate from "./Pages/Buses/BusCreate";
import BusDetails from "./Pages/Buses/BusDetails";
import BusEdit from "./Pages/Buses/BusEdit";
import HomeParent from "./Pages/ParentPanel/ParentHome/ParentHome";
import ChildrenDetails from "./Pages/ParentPanel/ChildrenDetail/ChildrenDetails";
import TeacherAddMark from "./Pages/TeacherPanel/TeacherAddMark";
import TeacherEditMark from "./Pages/TeacherPanel/TeacherEditMark";
import TeacherViewMarks from "./Pages/TeacherPanel/TeacherViewMarks";
import StudentHome from "./Pages/StudentPanel/StudentHome";
import StudentAssignments from "./Pages/StudentPanel/StudentAssignments";
import StudentMarks from "./Pages/StudentPanel/StudentMarks";
import StudentSchedule from "./Pages/StudentPanel/StudentSchedule";
import ParentComplains from "./Pages/ParentPanel/ParentComplains/ParentComplains";
import Complains from "./Pages/Complains/Complains";
import ComplainDetails from "./Pages/Complains/ComplainDetails";
import Home from "./Pages/Home/Home";
import Dashboard from "./Pages/Dashboard/Dashboard";
import ImportStudents from "./Pages/ImportStudents/ImportStudents";
import StudentOligation from "./Pages/StudentPanel/StudentObligation";
import TeacherOligation from "./Pages/TeacherPanel/TeacherObligation";
import StudentCategories from "./Pages/StudentPanel/StudentLibrary/StudentCategories";
import StudentCategoriesDetalis from "./Pages/StudentPanel/StudentLibrary/StudentCategoriesDetalis";
import Tutorials from "./Pages/TeacherPanel/TeacherTutorials.js/Tutorials";
import TutorialAdd from "./Pages/TeacherPanel/TeacherTutorials.js/TutorialAdd";
import StudentSubjects from "./Pages/StudentPanel/StudentTutorials/StudentSubjects";
import TutorialEdit from "./Pages/TeacherPanel/TeacherTutorials.js/TutorialEdit";
import StudentClasses from "./Pages/StudentPanel/StudentTutorials/StudentClasses";
import TeacherCategories from "./Pages/TeacherPanel/TeacherLibrary/TeacherCategories";
import TeacherCategoriesDetalis from "./Pages/TeacherPanel/TeacherLibrary/TeacherCategoriesDetalis";
import StudentTutorials from "./Pages/StudentPanel/StudentTutorials/StudentTutorials";
import TutorialDetails from "./Pages/StudentPanel/StudentTutorials/TutorialDetalis";
import Profile from "./Pages/Profile/Profile";
import TeacherTutorialDetalis from "./Pages/TeacherPanel/TeacherTutorials.js/TeacherTutorialDetalis";
import Certificates from "./Pages/Certificates/Certificates";
import CertificatesClassrooms from "./Pages/Certificates/CertificatesClassrooms";
import AdminTutorials from "./Pages/AdminTutorials/AdminTutorials";
import ClassTutorials from "./Pages/AdminTutorials/ClassTutorials";
import ClassTutorialsDetails from "./Pages/AdminTutorials/ClassTutorialDetails";



const ProtectedRoute = ({
  isAllowed,
  redirectPath = '/login',
  children,
}) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }

  return children ? children : <Outlet />;
};

function App(props) {
  const user = props.user;
  return (
    <Router>
      <Layout>
        <Routes>
          <Route element={<ProtectedRoute isAllowed={user == null}
            redirectPath={
              user && user.data.role === 0 || user && user.data.role === 1 ? '/dashboard' :
                user && user.data.role === 2 ? '/teacher/home' :
                  user && user.data.role === 3 ? '/parent/home' :
                    user && user.data.role === 4 ? '/student/home' :
                      '/login'
            } />} >
            <Route exact path="/" element={<Home />} />
            <Route exact path="/login" element={<LogIn />} />
          </Route>

          <Route exact path="/profile" element={<Profile />} />

          <Route element={<ProtectedRoute isAllowed={!!user && (user.data.role === 0 || user.data.role === 1)} />} >
            <Route exact path="/dashboard" element={<Dashboard />} />
            <Route exact path="/absents" element={<Absents />} />
            <Route exact path="/categories" element={<Categoreis />} />
            <Route exact path="/categories/:id" element={<CategoryDetails />} />
            <Route exact path="/books" element={<Books />} />
            <Route exact path="/book/add" element={<BookAdd />} />
            <Route exact path="/book/edit/:id" element={<BookEdit />} />
            <Route exact path="/buses" element={<Buses />} />
            <Route exact path="/bus/create" element={<BusCreate />} />
            <Route exact path="/buses/:id" element={<BusDetails />} />
            <Route exact path="/buses/:id/edit" element={<BusEdit />} />
            <Route exact path="/absents/classroom/:id" element={<ClassroomAbsents />} />
            <Route exact path="/create/schedule" element={<Schedule />} />
            <Route exact path="/edit/schedule/:id" element={<EditSchedule />} />
            <Route exact path="/subjects" element={<Subjects />} />
            <Route exact path="/subjects" element={<Subjects />} />
            <Route exact path="/classes" element={<Classes />} />
            <Route exact path="/classes/:id" element={<ClassDetails />} />
            <Route exact path="/students" element={<Students />} />
            <Route exact path="/students/:id" element={<StudentDetails />} />
            <Route exact path="/student/:id/edit" element={<StudentEdit />} />
            <Route exact path="/student/create" element={<StudentCreate />} />
            <Route exact path="/parents" element={<Parents />} />
            <Route exact path="/parents/:id" element={<ParentDetails />} />
            <Route exact path="/teachers" element={<Teachers />} />
            <Route exact path="/teachers/:id" element={<TeacherDetails />} />
            <Route exact path="/teacher/create" element={<TeacherCreate />} />
            <Route exact path="/teacher/:id/edit" element={<TeacherEdit />} />
            <Route exact path="/classrooms" element={<Classrooms />} />
            <Route exact path="/classrooms/:id" element={<ClassroomsDetails />} />
            <Route exact path="/classroom/create" element={<ClassroomCreate />} />
            <Route exact path="/classroom/:id/edit" element={<ClassroomEdit />} />
            <Route exact path="/admins" element={<Admins />} />
            <Route exact path="/admin/create" element={<AdminCreate />} />
            <Route exact path="/admin/:id/edit" element={<AdminEdit />} />
            <Route exact path="/events" element={<Cale />} />
            <Route exact path="/complains" element={<Complains />} />
            <Route exact path="/complains/:id" element={<ComplainDetails />} />
            <Route exact path="/import" element={<ImportStudents />} />
            <Route exact path="/certificates" element={<Certificates />} />
            <Route exact path="/certificates/class/:id" element={<CertificatesClassrooms />} />
            <Route exact path="/tutorial" element={<AdminTutorials />} />
            <Route exact path="/tutorial/:id" element={<ClassTutorials />} />
            <Route exact path="/class/tutorial/:id" element={<ClassTutorialsDetails />} />
          </Route>

          <Route element={<ProtectedRoute isAllowed={!!user && (user.data.role === 2)} />} >
            <Route exact path="/teacher/home" element={<TeacherHome />} />
            <Route exact path="/teacher/area" element={<TeacherPanel />} />
            <Route exact path="/teacher/classrooms/:id" element={<TeacherClassroomDetails />} />
            <Route exact path="/assignments/create" element={<AssignmentCreate />} />
            <Route exact path="/assignments" element={<Assignments />} />
            <Route exact path="/assignment/:id/edit" element={<AssignmentEdit />} />
            <Route exact path="/teacher/marks/add" element={<TeacherAddMark />} />
            <Route exact path="/teacher/marks/edit" element={<TeacherEditMark />} />
            <Route exact path="/teacher/marks/view" element={<TeacherViewMarks />} />
            <Route exact path="/objection" element={<TeacherOligation />} />
            <Route exact path="/tutorials" element={<Tutorials />} />
            <Route exact path="/tutorial/add" element={<TutorialAdd />} />
            <Route exact path="/tutorial/edit/:id" element={<TutorialEdit />} />
            <Route exact path="/teacher/toturials/:id" element={<TeacherTutorialDetalis />} />
            <Route exact path="/teacher/categories" element={<TeacherCategories />} />
            <Route exact path="/teacher/categories/:id" element={<TeacherCategoriesDetalis />} />
          </Route>

          <Route element={<ProtectedRoute isAllowed={!!user && (user.data.role === 3)} />} >
            <Route exact path="/parent/home" element={<HomeParent />} />
            <Route exact path="/parent/child/:id" element={<ChildrenDetails />} />
            <Route exact path="/parent/complains" element={<ParentComplains />} />
          </Route>

          <Route element={<ProtectedRoute isAllowed={!!user && (user.data.role === 4)} />} >
            <Route exact path="/student/home" element={<StudentHome />} />
            <Route exact path="/student/assignments" element={<StudentAssignments />} />
            <Route exact path="/student/marks" element={<StudentMarks />} />
            <Route exact path="/student/schedule" element={<StudentSchedule />} />
            <Route exact path="/student/objection" element={<StudentOligation />} />
            <Route exact path="/student/categories" element={<StudentCategories />} />
            <Route exact path="/student/categories/:id" element={<StudentCategoriesDetalis />} />
            <Route exact path="/student/classes/:id" element={<StudentSubjects />} />
            <Route exact path="/student/classes" element={<StudentClasses />} />
            <Route exact path="/student/toturials/:id" element={<StudentTutorials />} />
            <Route exact path="/toturials/:id" element={<TutorialDetails />} />
          </Route>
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

export default connect(mapStateToProps)(App);
