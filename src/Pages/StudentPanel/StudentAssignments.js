import React, { useEffect } from "react";
import { Card, List, Row, Col, Typography, Empty } from 'antd';
import * as actions from '../../redux/assignments/actions';
import { connect } from "react-redux";
import Spinner from "../../Components/Spinner";
import * as classroomsActions from './../../redux/classrooms/actions';
import * as studentActions from './../../redux/Students/actions';

function StudentAssignments(props) {
    const assignments = props.assignments;
    const user = props.user;
    let currentStudent = null;

    useEffect(() => {
        props.getStudents();
    }, []);

    useEffect(() => {
        if (props.students.length) {
            currentStudent = props.students.find(s => s.id === user.data.id);
            props.getStudentAssignments({
                classroom_id: currentStudent.classroom.id
            });
        }
    }, [props.students]);

    return (
        (assignments.length !== 0 ?
            <div>
                <Row>
                    <Col>
                        <List
                            style={{
                                height: '570px'
                            }}
                            grid={{
                                gutter: 16,
                            }}
                            dataSource={assignments ?? []}
                            renderItem={(item) => (
                                <List.Item>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Card
                                            style={{ minWidth: 200 }}
                                            hoverable
                                            title={
                                                <Row>
                                                    <Typography>{item.title}</Typography>
                                                    <Typography style={{ fontSize: '12px', marginLeft: '60px', marginTop: '5px' }} >{item.date}</Typography>
                                                </Row>
                                            }>
                                            {item.content}
                                        </Card>
                                    </div>
                                </List.Item>
                            )}
                        />
                    </Col>
                </Row>
            </div>
            : <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE} 
            imageStyle={{
                height: 60,
            }}
            >
            </Empty>)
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