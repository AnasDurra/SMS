import React from 'react';
import { DatePicker, Form, Input, Modal } from 'antd';
import moment from 'moment';

export default function NewEventModal({ visible, onCreate, onCancel }) {
    const [form] = Form.useForm();


    return (
        <Modal
            visible={visible}
            title="Add New Event"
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
                name="addEvent"
                requiredMark={false}
            >
                <Form.Item
                    name="content"
                    label="Content"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the content of the event',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="date"
                    label="Date"
                    rules={[
                        {
                            required: true,
                            message: 'Please input the content of the event',
                        },
                    ]}
                >
                    <DatePicker
                        disabledDate={(current) => {
                            let customDate = moment().format("YYYY-MM-DD");
                            return current && current < moment(customDate, "YYYY-MM-DD");
                        }}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
}