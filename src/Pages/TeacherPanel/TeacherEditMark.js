import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as classActions from '../../redux/classes/actions';
import * as teacherClassRoomsActions from './../../redux/teacherClassrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as marksActions from '../../redux/teacherMarks/actions';
import { Select, Form, Divider, Input, Button, Row, Col, PageHeader, notification } from "antd";

function TeacherEditMark(props) {
    const user = props.user;
    const { Option } = Select;
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const [selectedC, setSelectedC] = useState(null);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [error, setError] = useState(false);


    useEffect(() => {
        props.getTeacherClassrooms({
            teacher_id: user.data.id
        });
        props.getTypes();
    }, []);

    const teacherClassrooms = props.teacherClassrooms;
    const types = props.types;

    const handleSelectedClass = (value) => {
        console.log(value);
        setSelectedC(teacherClassrooms.find(c => c.id === value));
        console.log(selectedC);
    }

    const handleSelectedSubject = (value) => {
        setSelectedSubject(value);
    }

    const handleSelectedType = (value) => {
        console.log(value);
        setSelectedType(value);
    }

    const onEdit = (values) => {
        console.log(values);
        if (values.value < 0 || values.value > 100) {
            notification.error({
                message: 'Invalid Input',
                description: 'Please Check The Mark Value, It Must Be Between 0 and 100',
                placement: "bottomRight"
            })
        }
        else {
            props.editMark(values);
            navigate('/teacher/home');
        }
    }

    if (selectedC)
        console.log(selectedC.students);

    return (
        (teacherClassrooms && types ?
            <div>
                <Row>
                    <PageHeader title="Edit Marks :" />
                    <Col offset={2} span={20}>
                        <Form
                            form={form}
                            layout="vertical"
                            name="editMarks"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            <Form.Item
                                name="classroom_id"
                                label="Classroom : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The classroom is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select classroom'}
                                    onSelect={handleSelectedClass}
                                >
                                    {teacherClassrooms.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="subject_id"
                                label="Subject : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The subject is required',
                                    },
                                ]}
                            >
                                {selectedC ?
                                    <Select
                                        placeholder={'select subject'}
                                        onSelect={handleSelectedSubject}
                                    >
                                        {selectedC.teacher_subject.map(s => {
                                            return (
                                                <Option key={s.subject_id} value={s.subject_id}>{s.subject_name}</Option>
                                            );
                                        })}
                                    </Select>
                                    : <Select
                                        placeholder={'select subject'}
                                        disabled
                                    >
                                        {teacherClassrooms.map(c => {
                                            return (
                                                <Option key={c.id} value={c.id}>{c.name}</Option>
                                            );
                                        })}
                                    </Select>}
                            </Form.Item>

                            <Form.Item
                                name="type_id"
                                label="Types : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The type is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select subject'}
                                    disabled={!selectedSubject}
                                    onSelect={handleSelectedType}
                                >
                                    {types.map(t => {
                                        return (
                                            <Option key={t.id} value={t.id}>{t.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="student_id"
                                label="Student : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The student is required',
                                    },
                                ]}
                            >
                                {selectedC ?
                                    <Select
                                        placeholder={'select subject'}
                                        disabled={!selectedSubject}
                                        onSelect={handleSelectedType}
                                    >
                                        {selectedC.students.map(s => {
                                            return (
                                                <Option key={s.user.id} value={s.user.id}>{s.user.name}</Option>
                                            );
                                        })}
                                    </Select>
                                    : <Select
                                        placeholder={'select student'}
                                        disabled
                                    >
                                        {teacherClassrooms.map(c => {
                                            return (
                                                <Option key={c.id} value={c.id}>{c.name}</Option>
                                            );
                                        })}
                                    </Select>}
                            </Form.Item>

                            <Form.Item
                                name="value"
                                label="Mark Value : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The mark value is required',
                                    },
                                ]}
                            >
                                <Input
                                    disabled={!selectedType}
                                />
                            </Form.Item>

                            <Divider />

                            <div style={{ height: '10px' }}></div>
                            <Button
                                type="primary"
                                style={{
                                    position: 'absolute',
                                    right: '100px',
                                    width: '110px'
                                }}
                                onClick={() => {
                                    form
                                        .validateFields()
                                        .then((values) => {
                                            // form.resetFields();
                                            onEdit(values);
                                        })
                                        .catch((info) => {
                                            console.log('Validate Failed:', info);
                                        });
                                }}
                            >
                                Submit
                            </Button>
                            <div style={{ height: '30px' }}></div>
                        </Form>
                    </Col>
                </Row>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        teacherClassrooms: state.teacherClassroomsReducer.teacherClassrooms,
        teachers: state.teachersReducer.teachers,
        classes: state.classesReducer.classes,
        user: state.userReducer.user,
        types: state.teacherMarksReducer.types,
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
        getTypes: () => {
            dispatch(
                marksActions.getTypes()
            )
        },
        addMark: (payload) => {
            dispatch(
                marksActions.setMarks(payload)
            )
        },
        editMark: (payload) => {
            dispatch(
                marksActions.editMarks(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherEditMark);