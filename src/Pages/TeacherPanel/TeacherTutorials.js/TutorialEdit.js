import { Button, Col, Form, Input, message, notification, PageHeader, Row, Select, Upload } from "antd";
import React, { useEffect , useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as teacherSubjectActions from '../../../redux/teacherSubjects/actions';
import * as teacherClassroomActions from '../../../redux/teacherClassrooms/actions';
import * as teacherActions from '../../../redux/teachers/actions';
import * as tutorialsActions from '../../../redux/tutorials/actions';
import { UploadOutlined } from "@ant-design/icons";

function TutorialEdit(props) {
    const [form] = Form.useForm();
    const { Option } = Select;
    const location = useLocation();
    const navigate = useNavigate();
    const { TextArea } = Input;
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedSubject, setSelectedSubject] = useState(null);

    const teacherSubjects = props.teacherSubjects;
    const teacherClassrooms = props.teacherClassrooms;

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getTeacherSubjects({
            teacher_id: user.data.id
        });
        props.getTeacherClassrooms({
            teacher_id: user.data.id
        });
    }, [])

    const currentTutorial = location.state;

    const onEdit = (values) => {
        const user = props.user;
        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('description', values.description);
        formData.append('id', currentTutorial.id);
        values.id = currentTutorial.id;
        values.class_id = currentTutorial.class.id;
        values.subject_id = currentTutorial.subject.id;

        console.log(values);
        props.editTutorial(values);
        // setTimeout(() => {
            navigate('/tutorials');
            window.location.reload(true);
        // } , 100 );
    }

    const handleSelectedClass = (value) => {
        setSelectedClass(teacherClassrooms.find(c => c.id === value));
    }

    const handleSelectedSubject = (value) => {
        setSelectedSubject(value);
    }

    return ( 
        (teacherClassrooms ?
            <div>
                <Row>
                    <PageHeader onBack={() => navigate(-1)} title="Edit Tutorial" />
                    <Col offset={5} span={19}>
                        <Form
                            form={form}
                            layout="vertical"
                            name="editTutorial"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            {/* <Divider /> */}
                            <Form.Item
                                initialValue={currentTutorial.name}
                                name="name"
                                label="Name : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The name is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Name can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                initialValue={currentTutorial.description}
                                name="description"
                                label="Description : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The description is required',
                                    },
                                ]}
                            >
                                <TextArea row={4}/>
                            </Form.Item>

                            <Form.Item
                                initialValue={currentTutorial.class.name}
                                name="class_id"
                                label="Class : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The clss is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select class'}
                                    onSelect={handleSelectedClass}
                                >
                                    {teacherClassrooms.map(c => {
                                        return (
                                            <Option key={c.class_id} value={c.class_id}>{c.class_name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                initialValue={currentTutorial.subject.name}
                                name="subject_id"
                                label="Subject : "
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
                                    {teacherSubjects.map(s => {
                                        return (
                                            <Option key={s.id} value={s.id}>{s.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            <div style={{ height: '30px' }}></div>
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
                                            onEdit(values);
                                        })
                                        .catch((info) => {
                                            console.log('Validate Failed:', info);
                                        });
                                }}
                            >
                                Submit
                            </Button>
                            <div style={{ height: '140px' }}></div>
                        </Form>
                    </Col>
                </Row>
            </div>
        : null)
    );
}

const mapStateToProps = state => {
    return {
        teacherSubjects: state.teacherSubjectsReducer.teacherSubjects,
        teacherClassrooms: state.teacherClassroomsReducer.teacherClassrooms,
        teachers: state.teachersReducer.teachers,
        tutorials: state.tutorialsReducer.tutorials,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getTeacherSubjects: (paylaod) => {
            dispatch(
                teacherSubjectActions.getTeacherSubjects(paylaod)
            )
        },
        getTeacherClassrooms: (paylaod) => {
            dispatch(
                teacherClassroomActions.getTeacherClassrooms(paylaod)
            )
        },
        editTutorial: (payload) => {
            dispatch(
                tutorialsActions.editTutorial(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TutorialEdit);



