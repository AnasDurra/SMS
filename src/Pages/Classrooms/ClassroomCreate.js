import { Button, Divider, Form, Input, Select, Table, Typography, notification, Row, Col, PageHeader, Result } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as classActions from './../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as classroomActions from './../../redux/classrooms/actions';
import Spinner from "../../Components/Spinner";

function ClassroomCreate(props) {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const { Option } = Select;
    const [classId, setClassId] = useState(0);
    const [classStudents, setClassStudents] = useState([]);
    const [allowStudent, setAllowStudent] = useState(false);

    let toBeSent = [];

    useEffect(() => {
        props.getClasses();
        props.getStudents();
        props.getTeachers();
    }, [])

    const classes = props.classes;
    const students = props.students;
    const teachers = props.teachers;
    let selectedClass = classes.find(c => c.id === classId);

    const getValues = (values) => {
        setClassId(values.class_id);
        setClassStudents(
            students.filter(
                s => s.class.id === values.class_id && !s.student.classroom_id
            )
        );
    }

    const onCreate = (values) => {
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
            props.addClassroom(values);
            navigate('/classrooms');
        }

    }

    const selectedTeacher = (teacher_id, subject_id) => {
        toBeSent = toBeSent.filter(a => a.subject_id !== subject_id);
        toBeSent = toBeSent.concat({
            teacher_id: teacher_id,
            subject_id: subject_id,
        })
    }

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
                        <Select
                            style={{ width: "70%" }}
                            onSelect={(value) => selectedTeacher(value, record.id)}
                        >
                            {availableTeachers.map(a => {
                                return (
                                    <Option key={a.id} value={a.id}>{a.name}</Option>
                                );
                            })}
                        </Select>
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

    console.log(selectedClass);

    return (
        (!props.noClasses && !props.noStudents && !props.noTeachers ?
            (classes.length !== 0 && students.length !== 0 && teachers.length !== 0 ?
                <div>
                    <PageHeader onBack={() => navigate('/classrooms')} title="Add Classroom" />
                    <Row>
                        <Col offset={5} span={19}>
                            <Form
                                form={form}
                                layout="vertical"
                                name="addClassroom"
                                requiredMark={false}
                                wrapperCol={{
                                    span: 14
                                }}
                            >
                                <Typography style={{ fontSize: '25px' }}>ClassRoom Data</Typography>
                                <Divider />
                                <Form.Item
                                    name="name"
                                    label="ClassRoom Name : "
                                    rules={[
                                        {
                                            required: true,
                                            message: 'ClassRoom Name is required',
                                        },
                                        {
                                            pattern: /^[a-zA-Z0-9\s]+$/,
                                            message: 'ClassRoom Name can only include letters and numbers.',
                                        },
                                    ]}
                                >
                                    <Input />
                                </Form.Item>
                                <Form.Item
                                    name="capacity"
                                    label="Capacity : "
                                    rules={[
                                        {
                                            required: true,
                                            message: 'The Capacity is required.',
                                        },
                                        {
                                            pattern: /^[0-9]+$/,
                                            message: 'Capacity Must Be A Number.',
                                        },
                                        // {
                                        //     type: 'number',
                                        //     min: 1,
                                        //     max: 100,
                                        //     message: 'Please input a valid capacity.',
                                        // },
                                    ]}
                                >
                                    <Input onChange={() => checkAllowed(form.getFieldsValue())} />
                                </Form.Item>
                                <Form.Item
                                    name="class_id"
                                    label="Class : "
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
                                    initialValue={[]}
                                    name="students_id"
                                    label="Students : "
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
                                        right: '170px',
                                        width: '110px'
                                    }}
                                    onClick={() => {
                                        form
                                            .validateFields()
                                            .then((values) => {
                                                // form.resetFields();
                                                onCreate(values);
                                            })
                                            .catch((info) => {
                                                console.log('Validate Failed:', info);
                                            });
                                    }}
                                >Submit</Button>
                                <div style={{ height: '60px' }}></div>
                            </Form>
                        </Col>
                    </Row>
                </div>
                : <Spinner />)
            : <div>
                <Result
                    status="warning"
                    title="There are some problems with your operation."
                    subTitle="Try to check if you added classes, teachers and students to the system."
                    extra={
                        <Button
                            type="primary"
                            key="console"
                            onClick={() => navigate('/dashboard')}
                        >
                            Go To Dashboard
                        </Button>
                    }
                />
                <div style={{ height: '300px' }}></div>
            </div>)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
        teachers: state.teachersReducer.teachers,
        noClasses: state.classesReducer.noData,
        noStudents: state.studentsReducer.noData,
        noTeachers: state.teachersReducer.noData,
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
        addClassroom: (payload) => {
            dispatch(
                classroomActions.addClassroom(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomCreate);