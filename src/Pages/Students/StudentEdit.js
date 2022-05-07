import React, { useEffect, useState } from "react";
import { Form, Input, Button, Select, Typography, Divider, PageHeader, Row, Col } from 'antd';
import { connect } from "react-redux";
import * as classActions from './../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import { useLocation, useNavigate } from "react-router-dom";

function StudentEdit(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const { Option } = Select;

    useEffect(() => {
        props.getClasses();
    }, [])

    let classes = props.classes;
    let editStudent = location.state;

    const onEdit = (values) => {
        values.id = editStudent.id;
        props.editStudent(values);
        navigate(-1);
    }
    return (
        (classes.length !== 0 ?
            <div>
                <PageHeader onBack={() => navigate(-1)} title="Edit Student" />
                <Row>
                    <Col offset={5} span={19}>
                        <Form
                            form={form}
                            layout="vertical"
                            name="addStudent"
                            requiredMark={false}
                            wrapperCol={{
                                span: 20
                            }}
                        >
                            <Typography style={{ fontSize: '25px' }}>Student Data</Typography>
                            {/* <div style={{height: '20px'}}></div> */}
                            <Divider />
                            <Form.Item
                                initialValue={editStudent.name}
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
                                initialValue={editStudent.address}
                                name="address"
                                label="Address : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The Address is required.',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Address can only include letters.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                initialValue={editStudent.phone_num}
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
                                initialValue={editStudent.student.class_id}
                                name="class_id"
                                label="Class : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please Select a Class',
                                    },
                                ]}
                            >
                                <Select>
                                    {classes.map(c => {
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
                            <div style={{ height: '80px' }}></div>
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
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        editStudent: (paylaod) => {
            dispatch(
                studentActions.editStudent(paylaod)
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentEdit);