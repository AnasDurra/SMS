import { React } from "react";
import { Modal, Form, Input } from 'antd';

export default function UpdateSubjectModal({ visible, onUpdate, onCancel, record }) {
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
                name="updateSubject"
                requiredMark={false}
            >
                <Form.Item
                    initialValue={record ? record.name : null}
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