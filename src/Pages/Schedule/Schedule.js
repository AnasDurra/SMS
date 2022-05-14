import React from "react";
import { Form, Input, Button, Space, Typography } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

function Schedule() {

    const onFinish = values => {
        console.log('Received values of form:', values);
    };

    return (
        <Form name="dynamic_form_nest_item" onFinish={onFinish} autoComplete="off">
            <Form.Item
                label="Sunday"
                name="sunday"
            >
                <Form.List name="sunday">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => {
                                return (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'subject']}
                                            rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                        >
                                            <Input placeholder={'session ' + (key + 1)} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} />
                                    </Space>
                                )
                            }
                            )}
                            <Form.Item>
                                <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add field
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form.Item>



            <Form.Item
                label="Monday"
                name="monday"
            >
                <Form.List name="monday">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => {
                                return (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'subject']}
                                            rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                        >
                                            <Input placeholder={'session ' + (key + 1)} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} />
                                    </Space>
                                )
                            }
                            )}
                            <Form.Item>
                                <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add field
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form.Item>

            <Form.Item
                label="Tuesday"
                name="tuesday"
            >
                <Form.List name="tuesday">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => {
                                return (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'subject']}
                                            rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                        >
                                            <Input placeholder={'session ' + (key + 1)} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} />
                                    </Space>
                                )
                            }
                            )}
                            <Form.Item>
                                <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add field
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form.Item>

            <Form.Item
                label="Wednesday"
                name="wednesday"
            >
                <Form.List name="wednesday">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => {
                                return (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'subject']}
                                            rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                        >
                                            <Input placeholder={'session ' + (key + 1)} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} />
                                    </Space>
                                )
                            }
                            )}
                            <Form.Item>
                                <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add field
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form.Item>

            <Form.Item
                label="Thursday"
                name="thursday"
            >
                <Form.List name="thursday">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => {
                                return (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'subject']}
                                            rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                        >
                                            <Input placeholder={'session ' + (key + 1)} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} />
                                    </Space>
                                )
                            }
                            )}
                            <Form.Item>
                                <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add field
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form.Item>









            <Form.Item>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    );
}

export default Schedule;