import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { Button, Descriptions, Table, Typography, Statistic, PageHeader, Row, Col, Divider, Input, Space } from "antd";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as classActions from '../../redux/classes/actions';
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as scheduleActions from './../../redux/schedule/actions';
import Spinner from "../../Components/Spinner";
import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import * as archiveActions from '../../redux/archive/actions';

const days = [{ name: 'Sunday' }, { name: 'Monday' }, { name: 'Tuesday' }, { name: 'Wednesday' }, { name: 'Thursday' }]

function ClassroomsDetails(props) {
    const location = useLocation();

    useEffect(() => {
        props.getClasses();
        props.getTeachers();
        props.getClassrooms();
        props.check();
        props.getSchedule({
            classroom_id: location.state.id
        });
    }, [])

    const navigate = useNavigate();

    const classes = props.classes;
    const teachers = props.teachers;
    const classRooms = props.classrooms;
    const schedule = props.schedule;

    let currentClassroom = null;
    if (classRooms) {
        currentClassroom = classRooms.find(c => c.id === location.state.id);
        console.log(currentClassroom);
    }
    let roomClass = null; //the actual class
    if (classes && currentClassroom) {
        roomClass = classes.find(c => c.id === currentClassroom.class_id);
    }

    const handleDelete = (id) => {
        props.deleteClassroom({
            id: id
        });
        navigate('/classrooms');
    }

    let columns = [];
    if (teachers) {
        columns = [
            {
                title: 'Subject',
                dataIndex: 'subject_name',
                key: 'parentName',
                sorter: (a, b) => a.subject_name.length - b.subject_name.length,
                sortDirections: ['ascend', 'descend', 'ascend'],
                filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                    return (
                        <div style={{ padding: 8 }}>
                            <Input
                                style={{ marginBottom: 8, display: 'block' }}
                                placeholder="Search For Student"
                                value={selectedKeys[0]}
                                onChange={(e) => {
                                    setSelectedKeys(e.target.value ? [e.target.value] : []);
                                    confirm({ closed: false });
                                }}
                                onPressEnter={() => {
                                    confirm();
                                }}
                                onBlur={() => {
                                    confirm();
                                }}
                            />
                            <Space>
                                <Button
                                    size="small"
                                    style={{ width: 90 }}
                                    type="primary"
                                    onClick={() => confirm()}
                                    icon={<SearchOutlined />}
                                >
                                    Search
                                </Button>
                                <Button
                                    size="small"
                                    style={{ width: '90px' }}
                                    onClick={() => clearFilters({ confirm: true, closed: false })}
                                >
                                    Reset
                                </Button>
                            </Space>
                        </div>
                    )
                },
                filterIcon: () => {
                    return <SearchOutlined />
                },
                onFilter: (value, record) => {
                    return record.subject_name.toLowerCase().includes(value.toLowerCase());
                }
            },
            {
                title: 'Teacher',
                dataIndex: 'teacher_id',
                key: 'phoneNumber',
                render: (teacher_id) => {
                    const teacher = teachers.find(t => t.id === teacher_id);
                    return (
                        <Typography>
                            {teacher ? teacher.name : null}
                        </Typography>
                    );
                },
            }
        ];
    }

    let studentsColumn = [
        {
            title: 'Name',
            dataIndex: ['name'],
            key: 'studentName',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend'],
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                return (
                    <div style={{ padding: 8 }}>
                        <Input
                            style={{ marginBottom: 8, display: 'block' }}
                            placeholder="Search For Student"
                            value={selectedKeys[0]}
                            onChange={(e) => {
                                setSelectedKeys(e.target.value ? [e.target.value] : []);
                                confirm({ closed: false });
                            }}
                            onPressEnter={() => {
                                confirm();
                            }}
                            onBlur={() => {
                                confirm();
                            }}
                        />
                        <Space>
                            <Button
                                size="small"
                                style={{ width: 90 }}
                                type="primary"
                                onClick={() => confirm()}
                                icon={<SearchOutlined />}
                            >
                                Search
                            </Button>
                            <Button
                                size="small"
                                style={{ width: '90px' }}
                                onClick={() => clearFilters({ confirm: true, closed: false })}
                            >
                                Reset
                            </Button>
                        </Space>
                    </div>
                )
            },
            filterIcon: () => {
                return <SearchOutlined />
            },
            onFilter: (value, record) => {
                return record.name.toLowerCase().includes(value.toLowerCase());
            }
        },
        {
            title: 'Phone Number',
            dataIndex: ['phone_num'],
            key: 'studentPhone',
            sorter: (a, b) => a.subject_name.length - b.subject_name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
    ]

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

    const toEdit = () => {
        navigate('/edit/schedule/' + currentClassroom.id, { state: currentClassroom });
    }

    const handleScheduleDelete = () => {
        props.deleteSchedule({
            classroom_id: currentClassroom.id
        })
    }



    return (
        (currentClassroom && classes.length !== 0 && teachers.length !== 0 ?
            <div>
                <PageHeader
                    onBack={() => navigate(-1)}
                    title="Classroom Details"
                />
                <Descriptions layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Classroom Name">{currentClassroom.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Class">{roomClass.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Capacity">
                        <Statistic title="Students / Capacity" value={currentClassroom.students.length} suffix={' / ' + currentClassroom.capacity} />
                    </Descriptions.Item>
                    <Descriptions.Item span={3} label="Subjects">
                        <Table
                            rowKey="id"
                            columns={columns}
                            dataSource={currentClassroom.teacher_subject ?? []}
                            onRow={(record) => {
                                return {
                                    onClick: event => console.log(record)
                                }
                            }}
                            pagination={false}
                        />
                    </Descriptions.Item>
                    <Descriptions.Item span={3} label="Students">
                        <Table
                            rowKey="id"
                            columns={studentsColumn}
                            dataSource={currentClassroom.students ?? []}
                            onRow={(record) => {
                                return {
                                    onClick: event => {
                                        navigate('/students/' + record.user_id, { state: record.student })
                                    }
                                }
                            }}
                            pagination={false}
                        />
                    </Descriptions.Item>

                    <Descriptions.Item
                        span={3}
                        label={
                            <Row>
                                <Col offset={0}>
                                    <Typography>Schedule</Typography>
                                </Col>
                                {schedule.length != 0 ? props.checkYear ? props.checkYear.result == 1 ?
                                    <Col offset={21}>
                                        <EditOutlined onClick={toEdit} />
                                        <DeleteConfirm confirm={handleScheduleDelete}>
                                            <DeleteOutlined style={{ marginLeft: '16px' }} />
                                        </DeleteConfirm>
                                    </Col>
                                    : null : null : null}
                            </Row>
                        }>
                        {schedule.length !== 0 ?
                            <div>
                                <Table
                                    rowKey="day"
                                    columns={scheduleColumns}
                                    dataSource={schedule ?? []}
                                    pagination={false}
                                />
                            </div>
                            : <Button
                                onClick={() => navigate('/create/schedule', { state: location.state })}
                            >
                                Create Schedule
                            </Button>
                        }
                    </Descriptions.Item>
                </Descriptions>
                <Divider />
                <div style={{ height: '30px' }}></div>
                {props.checkYear ? props.checkYear.result == 1 ?
                    <Button
                        style={{ position: 'absolute', right: '255px', width: '120px' }}
                        type="primary"
                        onClick={() =>
                            navigate('/classroom/' + currentClassroom.id + '/edit',
                                { state: currentClassroom }
                            )
                        }
                    >
                        Edit Classroom
                    </Button>
                    : null : null}
                {props.checkYear ? props.checkYear.result == 1 ?
                    <DeleteConfirm confirm={() => handleDelete(currentClassroom.id)}>
                        <Button
                            style={{
                                position: 'absolute',
                                right: '100px',
                                background: '#ff4c4c',
                                borderColor: '#ff4c4c',
                            }}
                            type="primary"
                        >
                            Delete Classroom
                        </Button>
                    </DeleteConfirm>
                    : null : null}

                <div style={{ height: '50px' }}></div>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
        classes: state.classesReducer.classes,
        teachers: state.teachersReducer.teachers,
        schedule: state.scheduleReducer.schedule,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        deleteClassroom: (payload) => {
            dispatch(
                classRoomsActions.deleteClassroom(payload)
            )
        },
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getClassrooms: () => {
            dispatch(
                classRoomsActions.getCalssrooms()
            )
        },
        getSchedule: (payload) => {
            dispatch(
                scheduleActions.getSchedule(payload)
            )
        },
        deleteSchedule: (payload) => {
            dispatch(
                scheduleActions.deleteSchedule(payload)
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomsDetails);