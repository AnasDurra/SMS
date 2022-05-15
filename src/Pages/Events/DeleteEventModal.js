import React from 'react';
import { Form, Modal, Select } from 'antd';

export default function DeleteEventModal({ visible, onCancel, events, onDelete }) {
    const [form] = Form.useForm();
    const { Option } = Select;

    let currentEvents = events.events;

    return (
        (currentEvents ? 
        <Modal
            visible={visible}
            title="Delete Event"
            okText="Delete"
            cancelText="Cancel"
            onCancel={onCancel}
            onOk={() => {
                form
                    .validateFields()
                    .then((values) => {
                        form.resetFields();
                        onDelete(values);
                    })
                    .catch((info) => {
                        console.log('Validate Failed:', info);
                    });
            }}
        >
            <Form
                form={form}
                layout="vertical"
                name="deleteEvent"
                requiredMark={false}
            >
                <Form.Item
                    name="id"
                    label="Events"
                    rules={[
                        {
                            required: true,
                            message: 'Please select an event to delete',
                        },
                    ]}
                >
                    <Select
                        placeholder="Select an event to delete"
                        onSelect={() => console.log(form.getFieldsValue())}
                    >
                        {currentEvents.map(e => {
                            console.log(e.content);
                            return (
                                <Option key={e.id} value={e.id}>{e.content}</Option>
                            );
                        })}
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
        : null )
    );
}