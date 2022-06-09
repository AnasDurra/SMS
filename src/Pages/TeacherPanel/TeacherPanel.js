import { Divider, Table, Row, Col, PageHeader } from 'antd';
import PageLabel from "../../Components/PageLabel";
import { React, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as teacherSubjectActions from '../../redux/teacherSubjects/actions';
import * as teacherClassroomActions from '../../redux/teacherClassrooms/actions';
import * as teacherActions from '../../redux/teachers/actions';
import Spinner from '../../Components/Spinner';

function TeacherPanel(props) {
    const navigate = useNavigate();

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getTeacherSubjects({
            teacher_id: user.data.id
        });
        props.getTeacherClassrooms({
            teacher_id: user.data.id
        });
    }, []);

    const teacherSubjects = props.teacherSubjects;
    const teacherClassrooms = props.teacherClassrooms;

    const toDetails = (record) => {
        navigate('/teacher/classrooms/' + record.id, { state: record });
    }

    const teacherSubjectscolumns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'subjectName',
        }];

    const teacherClassroomscolumns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'classroomName',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
        {
            title: 'Capacity',
            dataIndex: 'capacity',
            key: 'capacity',
            width: '20%',
        }
    ];

    return (
        (teacherSubjects.length !== 0 || teacherClassrooms.length !== 0 ?
            <div>
                <Row justify="space-around" align="middle">
                    <Col span={12}>
                        <PageHeader title="Subjects :" />
                        <Table
                            rowKey="id"
                            columns={teacherSubjectscolumns}
                            dataSource={teacherSubjects ?? []}
                            pagination={false}
                        />
                    </Col>
                </Row>
                <Divider />
                <Row justify="space-around" align="middle">
                    <Col span={12}>
                        <PageHeader title="Classrooms :" />
                        <Table
                            rowKey="id"
                            columns={teacherClassroomscolumns}
                            dataSource={teacherClassrooms ?? []}
                            onRow={(record, rowIndex) => {
                                return {
                                    onClick: event => toDetails(record)
                                };
                            }}
                            pagination={false}
                        />
                    </Col>
                </Row>
            </div>
            : <Spinner />)

    );
}

const mapStateToProps = state => {
    return {
        teacherSubjects: state.teacherSubjectsReducer.teacherSubjects,
        teacherClassrooms: state.teacherClassroomsReducer.teacherClassrooms,
        teachers: state.teachersReducer.teachers,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getTeacherSubjects: (paylaod) => {
            dispatch(
                teacherSubjectActions.getTeacherSubjects(paylaod)
            )
        },
        getTeacherClassrooms: (paylaod) => {
            dispatch(
                teacherClassroomActions.getTeacherClassrooms(paylaod)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherPanel);
