import { Button, Col, Form, PageHeader, Row, Input } from "antd";
import React from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import moment from 'moment';
import * as complainsActions from '../../../redux/complains/actions';


function ParentComplains(props) {
    const [form] = Form.useForm();
    const { TextArea } = Input;
    const navigate = useNavigate();
    const user = props.user;

    const onCreate = (values) => {
        values.date = moment().format("YYYY-MM-DD");
        values.parent_id = user.data.id;
        props.sendComplain(values);
        navigate('/parent/home');
    }

    return (
        <div>
            <Row>
                <PageHeader onBack={() => navigate('/parent/home')} title="Send Complain" />
                <Col offset={5} span={19}>
                    <Form
                        form={form}
                        layout="vertical"
                        name="addAdmin"
                        requiredMark={false}
                        wrapperCol={{
                            span: 14
                        }}
                    >
                        <Form.Item
                            name="title"
                            label="Title : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The title is required',
                                },
                                {
                                    pattern: /^[a-zA-Z\s]+$/,
                                    message: 'Title can only include letters.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="content"
                            label="Content : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Content is required.',
                                },
                                {
                                    pattern: /^[a-zA-Z0-9\s]+$/,
                                    message: 'Content can only include letters and digits.',
                                },
                            ]}
                        >
                            <TextArea rows={8} />
                        </Form.Item>
                        <div style={{ height: '30px' }}></div>
                        <Button
                            type="primary"
                            style={{
                                position: 'absolute',
                                right: '170px',
                                width: '110px'
                            }}
                            onClick={() => {
                                form
                                    .validateFields()
                                    .then((values) => {
                                        // form.resetFields();
                                        onCreate(values);
                                    })
                                    .catch((info) => {
                                        console.log('Validate Failed:', info);
                                    });
                            }}
                        >
                            Submit
                        </Button>
                        <div style={{ height: '140px' }}></div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        sendComplain: (payload) => {
            dispatch(
                complainsActions.sendComplain(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ParentComplains);