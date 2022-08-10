import React, { useEffect } from "react";
import { Descriptions, Table, Row, Col, PageHeader, Space, Button, Typography, Input } from 'antd';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import Spinner from '../../../Components/Spinner';
import * as studentActions from './../../../redux/Students/actions';
import * as busActions from '../../../redux/buses/actions';
import * as classroomsActions from '../../../redux/classrooms/actions';
import * as teacherActions from './../../../redux/teachers/actions';
import * as parentsAction from '../../../redux/parents/actions';
import * as scheduleActions from '../../../redux/schedule/actions';

const absentsColumns = [
    {
        title: 'Unjustified',
        dataIndex: 'date',
        key: 'absentDate',
    },
];

const absentsColumnsJ = [
    {
        title: 'Justified',
        dataIndex: 'date',
        key: 'absentDate',
    },
];

function ChildrenDetails(props) {

    const location = useLocation();
    const navigate = useNavigate();
    let currentStudent = null;

    useEffect(() => {
        props.getStudents();
        props.getBuses();
        props.getClassrooms();
        props.getTeachers();
        props.getMarks({
            student_id: location.state.id
        });
        props.getSchedule({
            classroom_id: location.state.classroom.id
        })
    }, []);

    //Student Info
    let allStudents = [];
    if (props.students) {
        allStudents = props.students;
    }
    currentStudent = allStudents.find(s => s.id === location.state.id);

    const teachers = props.teachers;

    //Bus Info
    let busInfo = null;
    if (props.buses && currentStudent) {
        busInfo = props.buses.find(b => b.id === currentStudent.student.bus_id);
    }

    let classroom = null;
    if (props.classrooms && currentStudent) {
        classroom = props.classrooms.find(c => c.id === currentStudent.classroom.id);
    }

    let columns = [];
    if (teachers.length !== 0 && classroom) {
        columns = [
            {
                title: 'Teacher',
                dataIndex: 'teacher_id',
                key: 'tName',
                render: (teacher_id) => {
                    const teacher = teachers.find(t => t.id === teacher_id);
                    return (
                        <Typography>
                            {teacher.name}
                        </Typography>
                    );
                },
            },
            {
                title: 'Teacher Phone Number',
                dataIndex: 'teacher_id',
                key: 'tPhone',
                render: (teacher_id) => {
                    const teacher = teachers.find(t => t.id === teacher_id);
                    return (
                        <Typography>
                            {teacher.phone_num}
                        </Typography>
                    );
                },
            },
            {
                title: 'Subject',
                dataIndex: 'subject_name',
                key: 'parentName',
                // sorter: (a, b) => a.subject_name.length - b.subject_name.length,
                // sortDirections: ['ascend', 'descend', 'ascend'],
                // filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                //     return (
                //         <div style={{ padding: 8 }}>
                //             <Input
                //                 style={{ marginBottom: 8, display: 'block' }}
                //                 placeholder="Search For Student"
                //                 value={selectedKeys[0]}
                //                 onChange={(e) => {
                //                     setSelectedKeys(e.target.value ? [e.target.value] : []);
                //                     confirm({ closed: false });
                //                 }}
                //                 onPressEnter={() => {
                //                     confirm();
                //                 }}
                //                 onBlur={() => {
                //                     confirm();
                //                 }}
                //             />
                //             <Space>
                //                 <Button
                //                     size="small"
                //                     style={{ width: 90 }}
                //                     type="primary"
                //                     onClick={() => confirm()}
                //                     icon={<SearchOutlined />}
                //                 >
                //                     Search
                //                 </Button>
                //                 <Button
                //                     size="small"
                //                     style={{ width: '90px' }}
                //                     onClick={() => clearFilters({ confirm: true, closed: false })}
                //                 >
                //                     Reset
                //                 </Button>
                //             </Space>
                //         </div>
                //     )
                // },
                // filterIcon: () => {
                //     return <SearchOutlined />
                // },
                // onFilter: (value, record) => {
                //     return record.subject_name.toLowerCase().includes(value.toLowerCase());
                // }
            },
        ];
    }

    let marksColumns = [
        {
            title: 'Subject',
            dataIndex: 'subject_name',
            key: 'sName',
        },
        {
            title: 'Activities',
            dataIndex: '1',
            key: 'A',
            render: (v) => {
                if (v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Quizzes',
            dataIndex: '2',
            key: 'B',
            render: (v) => {
                if (v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Midterm Exam',
            dataIndex: '3',
            key: 'C',
            render: (v) => {
                if (v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Final Exam',
            dataIndex: '4',
            key: 'D',
            render: (v) => {
                if (v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Sum',
            dataIndex: 'avg',
            key: 'E',
            render: (v) => {
                if (v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
    ];

    const schedule = props.schedule;
    let scheduleColumns = [];
    if (schedule) {
        scheduleColumns = [
            {
                title: 'Day',
                dataIndex: 'day',
                key: 'day',
            },
            {
                title: 'First Session',
                dataIndex: '1',
                key: 'fs',
            },
            {
                title: 'Second Session',
                dataIndex: '2',
                key: 'ss',
            },
            {
                title: 'Third Session',
                dataIndex: '3',
                key: 'ts',
            },
            {
                title: 'Fourth Session',
                dataIndex: '4',
                key: 'fos',
            },
            {
                title: 'Fifth Session',
                dataIndex: '5',
                key: 'fis',
            },
            {
                title: 'Sixth Session',
                dataIndex: '6',
                key: 'ss',
            },
            {
                title: 'Seventh Session',
                dataIndex: '7',
                key: 'ses',
            },
            {
                title: 'Eigth Session',
                dataIndex: '8',
                key: 'es',
            },
        ]
    }


    return (
        (currentStudent && classroom ?
            <div>
                <Row justify="space-around">
                    <Col span={19}>
                        <Descriptions title={currentStudent.name + ' :'} layout="vertical" bordered>
                            <Descriptions.Item span={3} label="Class Name">{currentStudent.class.name}</Descriptions.Item>
                            <Descriptions.Item span={3} label="Absents">
                                <Row>
                                    <Col span={8}>
                                        <Table
                                            rowKey="id"
                                            dataSource={currentStudent.student.absents ?? []}
                                            columns={absentsColumns}
                                            pagination={false}
                                        />
                                    </Col>
                                    <Col offset={1} span={8} >
                                        <Table
                                            rowKey="id"
                                            dataSource={currentStudent.student.absents_j ?? []}
                                            columns={absentsColumnsJ}
                                            pagination={false}
                                        />
                                    </Col>
                                </Row>
                            </Descriptions.Item>
                            <Descriptions.Item span={3}>
                                <Typography style={{ fontSize: '25px' }} >Bus Info : </Typography>
                            </Descriptions.Item>
                            {busInfo ?
                                <Descriptions.Item span={3} label="Bus Supervisor Name">{busInfo.supervisor}</Descriptions.Item>
                                : null
                            }
                            {busInfo ?
                                <Descriptions.Item span={3} label="Bus Supervisor Phone Number">{busInfo.supervisor_num}</Descriptions.Item>
                                : null
                            }

                            <Descriptions.Item span={3}>
                                <Typography style={{ fontSize: '25px' }} >Teachers : </Typography>
                            </Descriptions.Item>

                            <Descriptions.Item span={3}>
                                <Table
                                    rowKey="id"
                                    columns={columns}
                                    dataSource={classroom.teacher_subject ?? []}
                                    // onRow={(record) => {
                                    //     return {
                                    //         onClick: event => console.log(record)
                                    //     }
                                    // }}
                                    pagination={false}
                                />
                            </Descriptions.Item>

                            <Descriptions.Item span={3}>
                                <Typography style={{ fontSize: '25px' }} >Marks : </Typography>
                            </Descriptions.Item>

                            <Descriptions.Item span={3}>
                                <Table
                                    rowKey="id"
                                    columns={marksColumns}
                                    dataSource={props.marks ?? []}
                                    // onRow={(record) => {
                                    //     return {
                                    //         onClick: event => console.log(record)
                                    //     }
                                    // }}
                                    pagination={false}
                                />
                            </Descriptions.Item>

                            <Descriptions.Item span={3}>
                                <Typography style={{ fontSize: '25px' }} >Schedule : </Typography>
                            </Descriptions.Item>

                            <Descriptions.Item span={3}>
                                <Table
                                    rowKey="id"
                                    columns={scheduleColumns}
                                    dataSource={schedule ?? []}
                                    pagination={false}
                                />
                            </Descriptions.Item>
                        </Descriptions>

                        <div style={{ height: '50px' }}></div>
                    </Col>
                </Row>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
        buses: state.busesReducer.buses,
        classrooms: state.classroomsReducer.classrooms,
        teachers: state.teachersReducer.teachers,
        marks: state.parentsReducer.marks,
        schedule: state.scheduleReducer.schedule,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getBuses: () => {
            dispatch(
                busActions.getBuses()
            )
        },
        getClassrooms: () => {
            dispatch(
                classroomsActions.getCalssrooms()
            )
        },
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getMarks: (payload) => {
            dispatch(
                parentsAction.getMarks(payload)
            )
        },
        getSchedule: (payload) => {
            dispatch(
                scheduleActions.getSchedule(payload)
            )
        },
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(ChildrenDetails);