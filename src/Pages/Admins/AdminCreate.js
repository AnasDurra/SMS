import { Button, Form, Input, PageHeader } from "antd";
import React from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as adminActions from '../../redux/admins/actions';

function AdminCreate(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onCreate = (values) => {
        console.log(values);
        props.addAdmin(values);
        navigate('/admins')
    }

    return (
        <div>
            <PageHeader onBack={() => navigate('/admins')} title="Create Admin" />
            <Form
                form={form}
                layout="vertical"
                name="addAdmin"
                requiredMark={false}
                wrapperCol={{
                    span: 14
                }}
            >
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
                <div style={{ height: '210px' }}></div>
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
                <div style={{ height: '60px' }}></div>
            </Form>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        
    }
}

const mapDispatchToProps = dispatch => {
    return {
        addAdmin: (payload) => {
            dispatch(
                adminActions.addAdmin(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminCreate);