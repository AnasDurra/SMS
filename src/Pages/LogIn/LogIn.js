import { Row, Col, Form, Input, Button, Typography, Image, PageHeader } from 'antd';
import React from "react";
import { connect } from "react-redux";
import { useNavigate } from 'react-router-dom';
import * as userActions from '../../redux/user/actions';

function LogIn(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onFinish = (values) => {
        props.logIn(values);
        document.addEventListener('validUser', function () {
            document.addEventListener('logged', function (event) {
                const user = event.detail;
                if (user.data.role === 0 || user.data.role === 1) {
                    navigate('/students');
                }
                else if (user.data.role === 2) {
                    navigate('/teacher/home');
                }
                else if (user.data.role === 3) {
                    navigate('/parent/home');
                }
                else if (user.data.role === 4) {
                    navigate('/student/home');
                }
            })
        })
    };

    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <div>
            <PageHeader onBack={() => navigate('/')} title="Home Page" />
            <div style={{ height: '124px' }}></div>
            <Row justify="space-around" align="middle">
                <Col offset={3} span={9}>
                    <Form
                        form={form}
                        layout="vertical"
                        name="login"
                        requiredMark={false}
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        wrapperCol={{
                            span: 14,
                            offset: 5
                        }}
                    >
                        <Typography
                            style={{ fontSize: '28px', textAlign: 'center', fontWeight: 'bold', color: '#7595a8' }}>Log in</Typography>
                        <br />
                        <Form.Item
                            name="username"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your username!',
                                }
                            ]}
                        >
                            <Input placeholder='User Name' />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your password!',
                                }
                            ]}
                        >
                            <Input.Password placeholder='Password' />
                        </Form.Item>
                        <br />
                        <Form.Item wrapperCol={{ offset: 5, span: 14 }}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                            >
                                Log in
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>
                <Col span={12}>
                    <Image
                        src="/Fingerprint-pana.png"
                        preview={false}
                        width={400}>
                    </Image>
                </Col>
            </Row>
            <div style={{ height: '124px' }}></div>
        </div>
    );
};

const mapStateToProps = state => {
    return {
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        logIn: (payload) => {
            dispatch(
                userActions.logInUser(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(LogIn);
