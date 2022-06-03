import { Button, Col, Divider, Form, Input, InputNumber, notification, PageHeader, Row, Select, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as classActions from './../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as classroomActions from './../../redux/classrooms/actions';

function ClassroomEdit(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const currentRoom = location.state;

    const [form] = Form.useForm();
    const { Option } = Select;
    const [classId, setClassId] = useState(currentRoom.class_id);
    const [classStudents, setClassStudents] = useState([]);
    const [allowStudent, setAllowStudent] = useState(false);



    let toBeSent = [];
    currentRoom.teacher_subject.map(t => {
        toBeSent = toBeSent.concat({
            teacher_id: t.teacher_id,
            subject_id: t.subject_id,
        })
    });

    let selectedStudents = [];
    currentRoom.students.map(s => selectedStudents = selectedStudents.concat(s.id));


    useEffect(() => {
        props.getClasses();
        props.getStudents();
        props.getTeachers();
    }, [])

    useEffect(() => {
        setClassStudents(students.filter(
            s => s.class.id === currentRoom.class_id
                && (!s.student.classroom_id || s.student.classroom_id === currentRoom.id)
        ));
    }, [props.students])

    const classes = props.classes;
    const students = props.students;
    const teachers = props.teachers;
    let selectedClass = classes.find(c => c.id === classId);

    const getValues = (values) => {
        setClassId(values.class_id);
        setClassStudents(
            students.filter(
                s => s.class.id === values.class_id && s.student.classroom_id
            )
        );
    }

    const onUpdate = (values) => {
        if (allowStudent) {
            notification.error({
                placement: "bottomRight",
                message: 'Too Much Students',
                description: 'Classroom Can\'t Contain More Than ' + values.capacity + ' Students'
            })
        }
        else if (toBeSent.length < selectedClass.subjects.length) {
            notification.error({
                placement: "bottomRight",
                description: 'Please Select A Teacher For Each Subject'
            })
        }
        else {
            values.teachers_id = toBeSent;
            values.id = currentRoom.id;
            props.updateClassroom(values);
            navigate(-1);
        }
    }

    const selectedTeacher = (teacher_id, subject_id) => {
        toBeSent = toBeSent.filter(a => a.subject_id !== subject_id);
        toBeSent = toBeSent.concat({
            teacher_id: teacher_id,
            subject_id: subject_id,
        })
    }

    console.log(currentRoom);

    let columns = [];
    if (teachers) {
        columns = [
            {
                title: 'Subject',
                dataIndex: 'name',
                key: 'subjectName',
                sorter: (a, b) => a.name.length - b.name.length,
                sortDirections: ['ascend', 'descend', 'ascend'],
                width: '20%'
            },
            {
                title: 'Teacher',
                dataIndex: 'teacher',
                key: 'phoneNumber',
                width: '20%',
                render: (select, record) => {
                    let availableTeachers = teachers.filter(t => {
                        let teacherSubjects = [];
                        t.teacher.subjects.map(s => teacherSubjects = teacherSubjects.concat(s.id));
                        teacherSubjects = teacherSubjects.filter(s => s === record.id);
                        return teacherSubjects.length;
                    })
                    return (
                        (currentRoom.teacher_subject.find(t => {
                            return (record.id == t.subject_id)
                        }) ?
                            <Select
                                defaultValue={currentRoom.teacher_subject.find(t => {
                                    return (record.id == t.subject_id)
                                }).teacher_id}
                                style={{ width: "70%" }}
                                onSelect={(value) => selectedTeacher(value, record.id)}
                            >
                                {availableTeachers.map(a => {
                                    return (
                                        <Option key={a.id} value={a.id}>{a.name}</Option>
                                    );
                                })}
                            </Select>
                            : <Select
                                placeholder="Select Teacher"
                                style={{ width: "70%" }}
                                onSelect={(value) => selectedTeacher(value, record.id)}
                            >
                                {availableTeachers.map(a => {
                                    return (
                                        <Option key={a.id} value={a.id}>{a.name}</Option>
                                    );
                                })}
                            </Select>
                        )
                    );
                }
            }
        ];
    }

    const checkAllowed = (values) => {
        if (values.students_id.length > values.capacity) {
            setAllowStudent(true);
        }
        else {
            setAllowStudent(false);
        }
    }

    return (
        (classes.length !== 0 && students.length !== 0 && teachers.length !== 0 ?
            <div>
                <PageHeader onBack={() => navigate(-1)} title="Edit Classroom" />
                <Row>
                    <Col offset={5} span={19} >
                        <Form
                            form={form}
                            layout="vertical"
                            name="addClassroom"
                            requiredMark={false}
                            wrapperCol={{
                                span: 20
                            }}
                        >
                            <Typography style={{ fontSize: '25px' }}>ClassRoom Data</Typography>
                            <Divider />
                            <Form.Item
                                name="name"
                                label="ClassRoom Name : "
                                initialValue={currentRoom.name}
                                rules={[
                                    {
                                        required: true,
                                        message: 'ClassRoom Name is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z\s]+$/,
                                        message: 'ClassRoom Name can only include letters.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="capacity"
                                label="Capacity : "
                                initialValue={currentRoom.capacity}
                                rules={[
                                    {
                                        required: true,
                                        message: 'The Capacity is required.',
                                    },
                                    {
                                        pattern: /^[0-9]+$/,
                                        message: 'Capacity Must Be A Number.',
                                    },
                                ]}
                            >
                                <InputNumber onChange={() => checkAllowed(form.getFieldsValue())} />
                            </Form.Item>
                            <Form.Item
                                name="class_id"
                                label="Class : "
                                initialValue={classId}
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please Select a Class',
                                    },
                                ]}
                            >
                                <Select
                                    onSelect={() => getValues(form.getFieldsValue())}
                                >
                                    {classes.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                name="students_id"
                                label="Students : "
                                initialValue={selectedStudents}
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please Select Students',
                                    },
                                ]}
                            >
                                <Select
                                    disabled={classId === 0}
                                    mode="multiple"
                                    onSelect={() => checkAllowed(form.getFieldsValue())}
                                    onDeselect={() => checkAllowed(form.getFieldsValue())}
                                >
                                    {classStudents.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                            <Table
                                style={{ width: '70%' }}
                                rowKey="id"
                                pagination={false}
                                columns={columns}
                                dataSource={selectedClass ? selectedClass.subjects : []}
                            />
                            <div style={{ height: '60px' }}></div>
                            <Button
                                type="primary"
                                style={{
                                    position: 'absolute',
                                    right: '300px',
                                    width: '110px'
                                }}
                                onClick={() => {
                                    form
                                        .validateFields()
                                        .then((values) => {
                                            // form.resetFields();
                                            onUpdate(values);
                                        })
                                        .catch((info) => {
                                            console.log('Validate Failed:', info);
                                        });
                                }}
                            >Submit</Button>
                            <Button
                                type="default"
                                style={{
                                    position: 'absolute',
                                    right: '170px',
                                    width: '110px'
                                }}
                                onClick={() => {
                                    navigate(-1);
                                }}
                            >
                                Cancel
                            </Button>
                            <div style={{ height: '70px' }}></div>
                        </Form>
                    </Col>
                </Row>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
        teachers: state.teachersReducer.teachers
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        updateClassroom: (payload) => {
            dispatch(
                classroomActions.updateClassroom(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomEdit);