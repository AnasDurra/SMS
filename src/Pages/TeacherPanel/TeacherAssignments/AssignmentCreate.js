import { Button, Divider, Form, Input, DatePicker, Select, Option, Typography, Row, Col, PageHeader, Result } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import moment from 'moment';
import { connect } from "react-redux";
import * as assignmentActions from '../../../redux/assignments/actions';
import * as teacherClassroomActions from '../../../redux/teacherClassrooms/actions';
import * as teacherActions from '../../../redux/teachers/actions';

function AssignmetsCreate(props) {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [classroomId, setClassroomId] = useState(0);
    const { Option } = Select;
    const { TextArea } = Input;
    const { RangePicker } = DatePicker;
    const [selectedDate, setSelectedDate] = useState();
    //let datee = moment().format("YYYY-MM-DD");

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getTeacherClassrooms({
            teacher_id: user.data.id
        });
    }, []);

    const teacherClassrooms = props.teacherClassrooms;
    let selectedClassroom = teacherClassrooms.find(c => c.id === classroomId);

    const getValues = (values) => {
        setClassroomId(values.classroom_id);
    }

    const onCreate = (values) => {
            const user = props.user;
            values.teacher_id = user.data.id;
            values.date = values.date.format("YYYY-MM-DD");
            //console.log(values);
            props.addAssignment(values);
            navigate('/assignments');
    }
    
    const onChange = (date, dateString) => {
        setSelectedDate(date.format("YYYY-MM-DD"));
        //datee = date.format("YYYY-MM-DD")
    }
    
    return ( 
            <div>
                <PageHeader onBack={() => navigate('/assignments')} title="Assignment" />
                <Row justify="space-around" align="middle">
                    <Col span={10}>
                        <Form
                        form={form}
                        layout="vertical"
                        name="addAssignment"
                        requiredMark={false}
                        wrapperCol={{
                            span: 20
                        }}
                        >
                            <Typography style={{ fontSize: '25px' }}>Add Assignment</Typography>
                            <Divider />
                            <Form.Item
                            name="classroom_id"
                            label="Select Classroom :"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please Select a Classroom',
                                },
                            ]}
                            >
                                <Select
                                onSelect={() => getValues(form.getFieldsValue())}
                                >
                                    {teacherClassrooms.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                            <Form.Item
                            name="title"
                            label="Title"
                            >
                                <Input placeholder="assignment title..." />
                            </Form.Item>
                            <Form.Item
                            name="content"
                            label="Content"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input the content of the assignment',
                                },
                            ]}
                            >
                                <TextArea rows={4} placeholder="assignment content..."  />
                            </Form.Item>
                            <Form.Item
                            name="date"
                            label="Date"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input the date of the assignment',
                                },
                            ]}
                            >
                            
                            <DatePicker
                                //defaultValue={moment}
                                onSelect={onChange}
                            />
                            </Form.Item>
                            <div style={{ height: '60px' }}></div>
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
    );
}

const mapStateToProps = state => {
    return {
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
        getTeacherClassrooms: (payload) => {
            dispatch(
                teacherClassroomActions.getTeacherClassrooms(payload)
        )
        },
        addAssignment: (payload) => {
            dispatch(
                assignmentActions.addAssignment(payload)
        )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AssignmetsCreate);