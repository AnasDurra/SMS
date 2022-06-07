import React, {useEffect} from "react";
import {  Card, List, Row, Col, Empty } from 'antd';
import { useNavigate, useLocation} from "react-router-dom";
import * as actions from '../../redux/assignments/actions';
import { connect } from "react-redux";
import Spinner from "../../Components/Spinner";
import * as classroomsActions from './../../redux/classrooms/actions';
import * as studentActions from './../../redux/Students/actions';

function StudentAssignments(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const assignments = props.assignments;
    const user = props.user;
    let currentStudent = null;
    let allStudents = [];

    useEffect(() => {
        props.getStudents();
        
    }, []);
    
    const students = props.students;

    if (students) {
        currentStudent = students.find(s => s.id === user.data.id);
    }
    console.log(currentStudent)

    // if(currentStudent){
    //     props.getStudentAssignments({
    //         classroom_id: currentStudent.classroom.id
    //     });
    // }
    

    return ( 
        //(assignments.length !== 0 ?
        <div>
            <Row>
                <Col>
                    <List
                        grid={{
                            gutter: 16,
                        }}
                        dataSource={assignments ?? []}
                        renderItem={(item) => (
                            <List.Item>
                                <div style={{display:'flex', justifyContent:'space-between'}}>
                                <Card 
                                style={{minWidth: 200}}
                                hoverable
                                title={item.title}>{item.content} 
                                {/* <br /> in {item.date} */}
                                </Card>
                                </div>
                            </List.Item>
                        )}
                    />
                </Col>
            </Row>
        </div>
        //: <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        assignments: state.assignmentsReducer.assignments,
        classrooms: state.classroomsReducer.classrooms,
        user: state.userReducer.user,
        students: state.studentsReducer.students,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudentAssignments: (payload) => {
            dispatch(
                actions.getStudentAssignments(payload)
            )
        },
        getClassrooms: () => {
            dispatch(
                classroomsActions.getCalssrooms()
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentAssignments);