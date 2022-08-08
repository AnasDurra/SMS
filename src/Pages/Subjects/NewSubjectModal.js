import { React, useState } from "react";
import { Modal, Form, Input, Radio } from 'antd';

export default function NewSubjectModal({ visible, onCreate, onCancel }) {
    const [form] = Form.useForm();
    return (
        <Modal
            visible={visible}
            title="Add New Subject"
            okText="Add"
            cancelText="Cancel"
            onCancel={onCancel}
            onOk={() => {
                form
                    .validateFields()
                    .then((values) => {
                        form.resetFields();
                        onCreate(values);
                    })
                    .catch((info) => {
                        console.log('Validate Failed:', info);
                    });
            }}
        >
            <Form
                form={form}
                layout="vertical"
                name="addSubject"
                requiredMark={false}
            >
                <Form.Item
                    name="name"
                    label="Subject Name"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the subject name.',
                        },
                        {
                            pattern: /^[a-zA-Z0-9\s]+$/,
                            message: 'Name can only include letters and numbers.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    );
}