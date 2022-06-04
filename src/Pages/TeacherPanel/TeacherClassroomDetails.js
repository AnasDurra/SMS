import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Descriptions, Table, Typography, PageHeader, Statistic, Select, Row, Col } from "antd";
import { connect } from "react-redux";
import * as classActions from '../../redux/classes/actions';
import * as teacherClassRoomsActions from './../../redux/teacherClassrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import Spinner from "../../Components/Spinner";

function TeacherClassroomDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getClasses();
        props.getTeacherClassrooms({
            teacher_id: user.data.id
        });
    }, []);



    const teacherClassrooms = props.teacherClassrooms;
    console.log(teacherClassrooms);
    const classes = props.classes;

    let currentClassroom = null;
    if (teacherClassrooms) {
        currentClassroom = teacherClassrooms.find(c => c.id === location.state.id);
    }
    let teacherRoomClass = null;
    if (classes) {
        teacherRoomClass = classes.find(c => c.id === location.state.class_id);
    }
    if (currentClassroom) {
        // console.log(currentClassroom);
    }

    console.log(currentClassroom);

    let studentsColumn = [
        {
            title: 'Name',
            dataIndex: ['user', 'name'],
            key: 'studentName',
            sorter: (a, b) => a.subject_name.length - b.subject_name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
        {
            title: 'Phone number',
            width: '40%',
            dataIndex: ['user', 'phone_num'],
            key: 'studentPhone',
            sorter: (a, b) => a.subject_name.length - b.subject_name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
    ]

    let subjectsColumn = [
        {
            title: 'Name (click to show marks)',
            dataIndex: 'subject_name',
            key: 'subjectName',
            sorter: (a, b) => a.subject_name.length - b.subject_name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
    ]

    console.log(currentClassroom.teacher_subject);
    // console.log(currentClassroom);
    let ts = [];
    ts = ts.concat(currentClassroom.teacher_subject);
    console.log(currentClassroom.teacher_subject);
    console.log(ts);

    const toMarks = (record) => {
        console.log(record);
        record.classroom_id = currentClassroom.id;
        navigate('/teacher/marks/view', {state: record});
    }

    return (
        (currentClassroom
            && classes.length !== 0
            && currentClassroom.students !== 0
            && currentClassroom.teacher_subject !== 0 ?
            <div>
                <Row justify="space-around" align="middle">
                    <Col span={14}>
                        <PageHeader
                            onBack={() => navigate(-1)}
                            title="Teacher Classroom Details"
                        />
                        <Descriptions layout="vertical" bordered>
                            <Descriptions.Item span={3} label="Classroom Name">{currentClassroom.name}</Descriptions.Item>
                            <Descriptions.Item span={3} label="Class">{teacherRoomClass.name}</Descriptions.Item>
                            <Descriptions.Item span={3} label="Capacity">
                                <Statistic title="Students / Capacity" value={currentClassroom.students.length} suffix={' / ' + currentClassroom.capacity} />
                            </Descriptions.Item>
                            <Descriptions.Item span={3} label="Subjects">
                                <Table
                                    rowKey="subject_id"
                                    columns={subjectsColumn}
                                    dataSource={ts ?? []}
                                    onRow={(record, rowIndex) => {
                                        return {
                                            onClick: event => toMarks(record)
                                        };
                                    }}
                                    pagination={false}
                                />
                            </Descriptions.Item>
                            <Descriptions.Item span={3} label="Students">
                                <Table
                                    rowKey="user_id"
                                    columns={studentsColumn}
                                    dataSource={currentClassroom.students ?? []}
                                    pagination={false}
                                />
                            </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        teacherClassrooms: state.teacherClassroomsReducer.teacherClassrooms,
        teachers: state.teachersReducer.teachers,
        classes: state.classesReducer.classes,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeacherClassrooms: (paylaod) => {
            dispatch(
                teacherClassRoomsActions.getTeacherClassrooms(paylaod)
            )
        },
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherClassroomDetails);
