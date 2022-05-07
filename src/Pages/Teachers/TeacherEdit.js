import { Button, Col, Divider, Form, Input, PageHeader, Row, Select, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as subjectActions from './../../redux/subjects/actions';
import * as teacherActions from './../../redux/teachers/actions';


function TeacherEdit(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const [form] = Form.useForm();
    const { Option } = Select;
    const currentTeacher = location.state;

    let currentTeacherSubjects = currentTeacher.teacher.subjects.map(s => s.id);
    const [subjectsIds, setSubjectsIds] = useState(currentTeacherSubjects);

    console.log(currentTeacherSubjects);

    useEffect(() => {
        props.getSubjects();
    }, []);

    let subjects = props.subjects;

    const onEdit = (values) => {
        values.id = currentTeacher.id;
        props.updateTeacher(values);
        navigate('/teachers');
    }

    function selectId(value) {
        setSubjectsIds(subjectsIds.concat(value));
    }

    function deSelectId(value) {
        setSubjectsIds(subjectsIds.filter(s => s !== value));
    }

    return (
        <div>
            <PageHeader onBack={() => navigate(-1)} title="Edit Teacher" />
            <Row>
                <Col offset={5} span={19}>
                    <Form
                        form={form}
                        layout="vertical"
                        name="addTeacher"
                        requiredMark={false}
                        wrapperCol={{
                            span: 20
                        }}
                    >
                        {/* <Typography style={{ fontSize: '30px' }}>Teacher Data</Typography>
                <Divider /> */}
                        <Form.Item
                            initialValue={currentTeacher.name}
                            name="name"
                            label="Name : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The name is required',
                                },
                                {
                                    pattern: /^[a-zA-Z\s]+$/,
                                    message: 'Name can only include letters.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            initialValue={currentTeacher.address}
                            name="address"
                            label="Address : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Address is required.',
                                },
                                {
                                    pattern: /^[a-zA-Z0-9\s\-]+$/,
                                    message: 'Address can only include letters and digits.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            initialValue={currentTeacher.phone_num}
                            name="phone_num"
                            label="Phone Number : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Phone Number is Required',
                                },
                                {
                                    pattern: /^[0-9]+$/,
                                    message: 'Phone Number can only include numbers.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            initialValue={subjectsIds}
                            name="subjects_id"
                            label="Subjects : "
                            rules={[
                                {
                                    required: true,
                                    message: 'Please Select a Subject',
                                },
                            ]}
                        >
                            <Select
                                showArrow
                                allowClear
                                // defaultValue={currentTeacherSubjects}
                                mode="multiple"
                                placeholder='Select Subject'
                                style={{ width: 500 }}
                                onSelect={selectId}
                                onDeselect={deSelectId}
                                onClear={() => setSubjectsIds([])}
                            >
                                {subjects.map(c => {
                                    return (
                                        <Option key={c.id} value={c.id}>{c.name}</Option>
                                    );
                                })}
                            </Select>
                        </Form.Item>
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
                                        form.resetFields();
                                        onEdit(values);
                                    })
                                    .catch((info) => {
                                        console.log('Validate Failed:', info);
                                    });
                            }}
                        >Submit</Button>
                        <div style={{ height: '160px' }}></div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        subjects: state.subjectsReducer.subjects,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getSubjects: () => {
            dispatch(
                subjectActions.getSubjects()
            )
        },
        updateTeacher: (payload) => {
            dispatch(
                teacherActions.updateTeacher(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherEdit);