import { PageHeader, Select, Form, Button, Row, Col, Divider, Input, notification } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as classActions from '../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as marksActions from '../../redux/teacherMarks/actions';
import * as obligationActions from '../../redux/obligations/actions';

function StudentOligation(props) {
    const user = props.user;
    const { Option } = Select;
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { TextArea } = Input;
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        props.getStudents();
        props.getTypes();
        props.getClasses();
    }, []);

    const classes = props.classes;
    const types = props.types;

    let currentStudent = null;
    if (props.students.length) {
        currentStudent = props.students.find(s => s.id === user.data.id);
    }

    let currentClass = null;
    if (props.classes.length) {
        currentClass = props.classes.find(c => c.id === currentStudent.class.id);
    }
    
    const onCreate = (values) => {
        console.log(values);
        if(error) {
            notification.error({
                message: 'Invalid Input',
                description: 'Please Check The Input',
                placement: "bottomRight"
            })
        }
        else {
            const user = props.user;
            values.student_id = user.data.id;
            props.sendObligation(values);
            navigate('/student/oligation');
        }
    }

    const handleSelectedSubject = (value) => {
        setSelectedSubject(value);
    }

    const handleSelectedType = (value) => {
        setSelectedType(value);
    }

    return ( 
        (currentClass ?
        <div>
            <Row>
                <PageHeader title="The obligation :" />
                    <Col offset={2} span={20}>
                        <Form
                            form={form}
                            layout="vertical"
                            name="addMarks"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            <Form.Item
                                name="subject_id"
                                label="Subjects : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The subject is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select subject'}
                                    onSelect={handleSelectedSubject}
                                >
                                    {currentClass.subjects.map(s => {
                                            return (
                                                <Option key={s.id} value={s.id}>{s.name}</Option>
                                            );
                                    })}
                                </Select>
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
                                    placeholder={'select type'}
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
                                name="body"
                                label="Content : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The Content is required.',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Content can only include letters and digits.',
                                    },
                                ]}
                            >
                                <TextArea
                                    rows={8}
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
                                            onCreate(values);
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
        students: state.studentsReducer.students,
        classes: state.classesReducer.classes,
        user: state.userReducer.user,
        types: state.teacherMarksReducer.types,
        obligations: state.obligationsReducer.obligations,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTypes: () => {
            dispatch(
                marksActions.getTypes()
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        sendObligation: (payload) => {
            dispatch(
                obligationActions.sendObligation(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentOligation);
