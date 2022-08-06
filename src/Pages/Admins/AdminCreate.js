import { Button, Col, Form, Input, PageHeader, Row, Typography, Divider, Select } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as adminActions from '../../redux/admins/actions';

function AdminCreate(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { Option } = Select;

    useEffect(() => {
        props.getTags();
    }, []);

    const onCreate = (values) => {
        props.addAdmin(values);
        navigate('/admins');
    };

    const tags = props.tags;

    return (
        (tags ?
        <div>
            <Row>
                <PageHeader onBack={() => navigate('/admins')} title="Add Admin" />
                <Col offset={5} span={19}>

                    <Form
                        form={form}
                        layout="vertical"
                        name="addAdmin"
                        requiredMark={false}
                        wrapperCol={{
                            span: 14
                        }}
                    >
                        <Typography style={{ fontSize: '25px' }}>Admin Data</Typography>
                        <Divider />
                        <Form.Item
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
                            name="address"
                            label="Address : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Address is required.',
                                },
                                {
                                    pattern: /^[a-zA-Z0-9\s]+$/,
                                    message: 'Address can only include letters and digits.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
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
                            name="responsibilities"
                            label="Permissions : "
                        >
                            <Select
                            mode="multiple"
                                // placeholder="select permissions"
                            >
                                {tags.map(t => {
                                    return (
                                        <Option key={t.id} value={t.id}>{t.responsibility_name}</Option>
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
        </div> : null)
    );
}

const mapStateToProps = state => {
    return {
        tags: state.adminsReducer.tags,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        addAdmin: (payload) => {
            dispatch(
                adminActions.addAdmin(payload)
            )
        },
        getTags: () => {
            dispatch(
                adminActions.getTags()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminCreate);