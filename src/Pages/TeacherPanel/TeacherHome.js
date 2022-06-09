import { React, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { Button, Image, Table, Typography, PageHeader, Row, Col, Divider } from "antd";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as classActions from '../../redux/classes/actions';
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as teacherScheduleActions from './../../redux/teacherSchedule/actions';
import Spinner from "../../Components/Spinner";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const days = [{ name: 'Sunday' }, { name: 'Monday' }, { name: 'Tuesday' }, { name: 'Wednesday' }, { name: 'Thursday' }]

function TeacherHome(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getTeacherSchedule({
            teacher_id: user.data.id
        });
    }, [])


    const teacherSchedule = props.teacherSchedule;

    let scheduleColumns = [];
    if (teacherSchedule) {
        scheduleColumns = [
            {
                title: 'Day',
                dataIndex: ['day'],
                key: 'day',
            },
            {
                title: "First Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['1', 'subject'],
                        key: 'fs',
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['1', 'classroom'],
                        key: 'fs'
                    },
                ]
            },
            {
                title: "Second Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['2', 'subject'],
                        key: 'ss'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['2', 'classroom'],
                        key: 'ss'
                    },
                ]
            },
            {
                title: "Third Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['3', 'subject'],
                        key: 'ts'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['3', 'classroom'],
                        key: 'ts'
                    },
                ]
            },
            {
                title: "Fourth Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['4', 'subject'],
                        key: 'fos'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['4', 'classroom'],
                        key: 'fos'
                    },
                ]
            },
            {
                title: "Fifth Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['5', 'subject'],
                        key: 'fis'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['5', 'classroom'],
                        key: 'fis'
                    },
                ]
            },
            {
                title: "Sixth Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['6', 'subject'],
                        key: 'sis'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['6', 'classroom'],
                        key: 'sis'
                    },
                ]
            },
            {
                title: "Seventh Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['7', 'subject'],
                        key: 'ses'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['7', 'classroom'],
                        key: 'ses'
                    },
                ]
            },
            {
                title: "Eigth Session",
                children: [
                    {
                        title: "Subject",
                        dataIndex: ['8', 'subject'],
                        key: 'es'
                    },
                    {
                        title: "Class-R",
                        dataIndex: ['8', 'classroom'],
                        key: 'es'
                    },
                ]
            },
        ]
    }

    return (
        (teacherSchedule ?
            <div>
                <Row style={{ paddingLeft: '20px' }}>
                    <Col >
                        <PageHeader title="Weekly Schedule :" />
                        <Divider />
                        <Table
                            rowKey="day"
                            pagination={false}
                            columns={scheduleColumns}
                            dataSource={teacherSchedule ?? []}
                        />
                    </Col>
                </Row>
            </div>
            : <Row justify="space-around">
                <Col>
                    <div style={{ height: '40px' }}></div>
                    <Image
                        preview={false}
                        width={500}
                        src="/Calendar-rafiki.png"
                    />
                </Col>
            </Row>)
    );
}

const mapStateToProps = state => {
    return {
        teachers: state.teachersReducer.teachers,
        user: state.userReducer.user,
        teacherSchedule: state.teacherScheduleReducer.teacherSchedule,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getTeacherSchedule: (payload) => {
            dispatch(
                teacherScheduleActions.getTeacherSchedule(payload)
            )
        },
    }
}
export default connect(mapStateToProps, mapDispatchToProps)(TeacherHome);


