import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { Button, Descriptions, Table, Typography, Statistic, Spin, PageHeader } from "antd";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as classActions from '../../redux/classes/actions';
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';

function ClassroomsDetails(props) {

    useEffect(() => {
        props.getClasses();
        props.getTeachers();
        props.getClassrooms();
    }, [])

    const location = useLocation();
    const navigate = useNavigate();

    const classes = props.classes;
    const teachers = props.teachers;

    const classRooms = props.classrooms;

    let currentClassroom = null;
    if (classRooms) {
        currentClassroom = classRooms.find(c => c.id === location.state.id);
    }
    let roomClass = null; //the actual class
    if (classes) {
        roomClass = classes.find(c => c.id === currentClassroom.class_id);
    }

    const handleDelete = (id) => {
        console.log(id);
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
                sortDirections: ['ascend', 'descend', 'ascend']
            },
            {
                title: 'Teacher',
                dataIndex: 'teacher_id',
                key: 'phoneNumber',
                render: (teacher_id) => {
                    const teacher = teachers.find(t => t.id === teacher_id);
                    return (
                        <Typography>
                            {teacher.name}
                        </Typography>
                    );
                },
            }
        ];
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
                        />
                    </Descriptions.Item>
                </Descriptions>

                <div style={{ height: '30px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '255px', width: '80px' }}
                    type="primary"
                    onClick={() =>
                        navigate('/classroom/' + currentClassroom.id + '/edit',
                            { state: currentClassroom }
                        )
                    }
                >
                    Edit
                </Button>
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
                <div style={{ height: '50px' }}></div>
            </div>
            : <Spin size="large" style={{ textAllign: 'center', height: '600px', paddingTop: '250px', paddingLeft: '600px' }} />)
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
        classes: state.classesReducer.classes,
        teachers: state.teachersReducer.teachers,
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
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomsDetails);