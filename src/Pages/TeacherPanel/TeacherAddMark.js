import { PageHeader, Select, Form, Button, Row, Col, Input, Divider, Table, notification } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as classActions from '../../redux/classes/actions';
import * as teacherClassRoomsActions from './../../redux/teacherClassrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as marksActions from '../../redux/teacherMarks/actions';

function TeacherAddMark(props) {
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
            props.addMark({
                info: toBeSent
            })
            navigate('/teacher/home/id');
        }
    }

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

    let toBeSent = [];
    if(selectedType && selectedC) {
        selectedC.students.map(s => {
            toBeSent = toBeSent.concat({
                student_id: s.user_id,
                subject_id: selectedSubject,
                type_id: selectedType,
                value: 0
            })
        })
    }

    console.log(toBeSent);

    const setValue = (record, value) => {
        console.log(value.target.value);
        console.log(record);
        if(value.target.value >= 0 && value.target.value <= 100) {
            setError(false);
            toBeSent.map(s => {
                if(s.student_id === record.user_id) {
                    s.value = value.target.value;
                    return s;
                } 
                else {
                    return s;
                }
            })
        }
        else {
            setError(true);
            notification.error({
                message: 'Invalid Input',
                description: 'Enter A Number Between 0 and 100',
                placement: "bottomRight"
            })
        }
    }

    const columns = [
        {
            title: 'Name',
            dataIndex: ['user', 'name'],
            key: 'name'
        },
        {
            title: 'Mark',
            dataIndex: ['user', 'id'],
            key: 'mark',
            width : '30%',
            render: (select, record) => {
                return (
                    <Input
                        onChange={(value) => setValue(record, value)}
                    />
                );
            }
        }
    ];


    return (
        (teacherClassrooms && types ?
            <div>
                <Row>
                    <PageHeader title="Add Marks :" />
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
                                name="classroom"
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
                                name="subject"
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
                                name="type"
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

                            <Table
                                dataSource={selectedC ? selectedC.students ?? [] : []}
                                columns={columns}
                                rowKey="user_id"
                                style={{
                                    width: '70%'
                                }}
                                pagination={false}
                            />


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
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherAddMark);