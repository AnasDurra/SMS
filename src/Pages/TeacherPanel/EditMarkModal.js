import { React } from "react";
import { Modal, Form, Input } from 'antd';

export default function EditMarkModal({ visible, onEdit, onCancel, record }) {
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
                style={{height: "100px"}}
            >
                <Form.Item
                    initialValue={record ? record.mark.value : null}
                    name="value"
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
                <Form.Item
                    initialValue={record ? record.student.id : null}
                    name="student_id"/>
                <Form.Item
                    initialValue={record ? record.subject.id : null}
                    name="subject_id"/>
                <Form.Item
                    initialValue={record ? record.type.id : null}
                    name="type_id"/>
            </Form>
        </Modal>
    );
}