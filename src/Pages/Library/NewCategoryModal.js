import { React, useState } from "react";
import { Modal, Form, Input, Radio } from 'antd';

export default function NewCategoryModal({ visible, onCreate, onCancel }) {
    const [form] = Form.useForm();
    return (
        <Modal
            visible={visible}
            title="Add New Category"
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
                name="addCategory"
                requiredMark={false}
            >
                <Form.Item
                    name="name"
                    label="Category Name"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the class name',
                        },
                        {
                            pattern: /^[a-zA-Z\s]+$/,
                            message: 'Name can only include letters.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    );
}