import { React } from "react";
import { Modal, Form, Input } from 'antd';

export default function EditProfileModal({ visible, onUpdate, onCancel, record }) {
    const [form] = Form.useForm();
    console.log(record);
    return (
        <Modal
            visible={visible}
            title="Update Subject"
            okText="Submit"
            cancelText="Cancel"
            onCancel={onCancel}
            onOk={() => {
                form
                    .validateFields()
                    .then((values) => {
                        form.resetFields();
                        onUpdate(values);
                    })
                    .catch((info) => {
                        console.log('Validate Failed:', info);
                    });
            }}
        >
            <Form
                form={form}
                layout="vertical"
                name="editProfile"
                requiredMark={false}
            >
                <Form.Item
                    initialValue={record ? record.username : null}
                    name="username"
                    label="User Name"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the user name.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    initialValue={record ? record.password : null}
                    name="password"
                    label="Password"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the password.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    );
}