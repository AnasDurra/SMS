import { React } from "react";
import { Modal, Form, Input } from 'antd';

export default function EditCategoryModal({ visible, onEdit, onCancel, value }) {
    const [form] = Form.useForm();
    return (
        <Modal
            visible={visible}
            title="Edit Category"
            okText="Edit"
            cancelText="Cancel"
            onCancel={onCancel}
            onOk={() => {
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
        >
            <Form
                form={form}
                layout="vertical"
                name="editCategory"
                requiredMark={false}
            >
                <Form.Item
                    initialValue={value}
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