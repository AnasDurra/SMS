import { Button, Col, Divider, Form, Input, InputNumber, Radio, Row, Select, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as classActions from './../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import * as teacherActions from './../../redux/teachers/actions';

function ClassroomEdit(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const [form] = Form.useForm();
    const { Option } = Select;
    const [classId, setClassId] = useState(0);
    const [classStudents, setClassStudents] = useState([]);

    const currentRoom = location.state;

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
        console.log(values);
        setClassId(values.class_id);
        setClassStudents(
            students.filter(
                s => s.class.id === values.class_id && !s.student.classroom_id
            )
        );
    }

    const onCreate = (values) => {
        // console.log(values);
        values.teachers_id = toBeSent;
        console.log(values);
        // props.addClassroom(values)
    }

    const selectedTeacher = (teacher_id, subjects_id) => {
        toBeSent = toBeSent.filter(a => a.subjects_id !== subjects_id);
        toBeSent = toBeSent.concat({
            teacher_id: teacher_id,
            subjects_id: subjects_id,
        })
        // console.log(teacher_id, subjects_id);
        console.log(toBeSent);
    }

    let columns = [];
    if(teachers) {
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
                        teacherSubjects =  teacherSubjects.filter(s => s === record.id);
                        return teacherSubjects.length; 
                    })
                    return(
                        <Select
                            style={{width: "70%"}}
                            onSelect={(value) => selectedTeacher(value, record.id)}
                        >
                            {availableTeachers.map(a => {
                                return(
                                    <Option key={a.id} value={a.id}>{a.name}</Option>
                                );
                            })}
                        </Select>
                    );
                }
            }
        ];
    }


    return (
        (classes.length !== 0 && students.length !== 0 && teachers.length !== 0 ?
            <Form
                form={form}
                layout="vertical"
                name="addClassroom"
                requiredMark={false}
                wrapperCol={{
                    span: 20
                }}
            >
                <Typography style={{ fontSize: '30px' }}>ClassRoom Data</Typography>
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
                    <InputNumber />
                </Form.Item>
                <Form.Item
                    name="class_id"
                    label="Class : "
                    initialValue={currentRoom.class_id}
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
                    initialValue={currentRoom.students_id}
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
                    >
                        {classStudents.map(c => {
                            return (
                                <Option key={c.id} value={c.id}>{c.name}</Option>
                            );
                        })}
                    </Select>
                </Form.Item>
                {/* <Form.Item
                    name="subjects_teachers"
                    label="Subjects-Teachers : "
                    rules={[
                        {
                            required: true,
                            message: 'Please Select Teachers',
                        },
                    ]}
                > */}
                    <Table
                    style={{width: '70%'}}
                        rowKey="id"
                        pagination={false}
                        columns={columns}
                        dataSource={selectedClass ? selectedClass.subjects : []}
                    />
                {/* </Form.Item> */}
                <div style={{ height: '20px' }}></div>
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
        addClassroom: (payload) => {
            dispatch(
                teacherActions.addTeacher(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomEdit);