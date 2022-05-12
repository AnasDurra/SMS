import { Row, Col, Form, Input, Button, Checkbox, Typography, Image } from 'antd';
import React from "react";
import 'antd/dist/antd.css';

function LogIn(props) {
    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log('Success:', values);
    };
    
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <div>
            <div style={{ height: '210px' }}></div>
            <Row>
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
                        <Typography style={{ fontSize: '28px', textAlign:'center', fontWeight: 'bold', color: '#7595a8'}}>Log in</Typography>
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
                            <Input placeholder='User Name'/>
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
                            <Input.Password placeholder='Password'/>
                        </Form.Item>
                        <br />
                        <Form.Item wrapperCol={{ offset: 5, span: 14 }}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                style={{background: '#7595a8', borderColor: '#7595a8'}}
                            >
                                Log in
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>
                <Col span={12}>
                    <Image 
                        src= "./id1.png"  
                        preview={false}
                        width={300}>
                    </Image>
                </Col>
            </Row>
        </div>
    );
};
export default LogIn;
