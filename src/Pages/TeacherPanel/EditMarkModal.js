import { React } from "react";
import { Modal, Form, Input } from 'antd';

export default function EditMarkModal({ visible, onEdit, onCancel, value }) {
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
                name="editMark"
                requiredMark={false}
            >
                <Form.Item
                    initialValue={value}
                    name="mark"
                    label="Mark"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the mark',
                        },
                        {
                            message: 'Mark can only include numbers.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    );
}