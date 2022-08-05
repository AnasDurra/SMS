import { Button, Col, Form, Input, message, notification, PageHeader, Row, Select, Upload } from "antd";
import React, { useEffect , useState} from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as teacherSubjectActions from '../../../redux/teacherSubjects/actions';
import * as teacherClassroomActions from '../../../redux/teacherClassrooms/actions';
import * as teacherActions from '../../../redux/teachers/actions';
import * as tutorialsActions from '../../../redux/tutorials/actions';
import { UploadOutlined } from "@ant-design/icons";

function TutorialAdd(props) {

    const [form] = Form.useForm();
    const { Option } = Select;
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

    let filee = null;

    const onCreate = (values) => {
        const user = props.user;
        const formData = new FormData();
        formData.append('file', filee);
        formData.append('name', values.name);
        formData.append('description', values.description);
        formData.append('class_id', values.class_id);
        formData.append('subject_id', values.subject_id);
        formData.append('teacher_id', user.data.id);

        console.log(values);
        if (!filee) {
            notification.error({
                message: 'Unable To Add a Tutorial',
                description: 'you need to select a tutorial to upload' ,
                placement: 'bottomRight'
            })
        }
        else {
            props.addTutorial(formData);
            setTimeout(() => {
                navigate('/tutorials');
                //window.location.reload(true);
            }, 100);
        }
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
                    <PageHeader onBack={() => navigate(-1)} title="Add Tutorial" />
                    <Col offset={5} span={19}>

                        <Form
                            form={form}
                            layout="vertical"
                            name="addTutorial"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            {/* <Divider /> */}
                            <Form.Item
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
                                name="description"
                                label="Description : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The description is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Description can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <TextArea row={4}/>
                            </Form.Item>

                            <Form.Item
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
                                name="subject_id"
                                label="Subject : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The subject is required',
                                    },
                                ]}
                            >
                                {selectedClass ?
                                    <Select
                                        placeholder={'select subject'}
                                        onSelect={handleSelectedSubject}
                                    >
                                        {selectedClass.teacher_subject.map(s => {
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
                                                <Option key={c.class_id} value={c.class_id}>{c.class_name}</Option>
                                            );
                                        })}
                                    </Select>}
                            </Form.Item>

                            <Row>
                                <Col span={6}>
                                    <Upload
                                        beforeUpload={(file) => {
                                            filee = file;
                                        }}
                                        listType="picture"
                                        // showUploadList={{pr}}
                                        progress={true}
                                    >
                                        <Button icon={<UploadOutlined />}>Click to Upload</Button>
                                    </Upload>
                                </Col>
                            </Row>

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
                                            onCreate(values);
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
        addTutorial: (payload) => {
            dispatch(
                tutorialsActions.addTutorial(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TutorialAdd);