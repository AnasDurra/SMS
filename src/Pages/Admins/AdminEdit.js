import { Button, Col, Form, Input, PageHeader, Row, Select } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as adminActions from '../../redux/admins/actions';

function AdminEdit(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const { Option } = Select;

    const currentAdmin = location.state;

    const tags = props.tags;
    let currentTags = [];
    currentAdmin.admin.responsibilities.map((t) => {
        currentTags = currentTags.concat(t.id);
    })

    useEffect(() => {
        props.getTags();
    }, []);

    const onEdit = (values) => {
        values.id = currentAdmin.id;
        props.updateAdmin(values);
        navigate('/admins')
    }

    return (
        <div>
            <PageHeader onBack={() => navigate('/admins')} title="Edit Admin" />
            <Row>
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
                            initialValue={currentAdmin.name}
                            name="name"
                            label="Name : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The name is required',
                                },
                                {
                                    pattern: /^[a-zA-Z\s]+$/,
                                    message: 'Name can only include letters.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            initialValue={currentAdmin.address}
                            name="address"
                            label="Address : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Address is required.',
                                },
                                {
                                    pattern: /^[a-zA-Z0-9\s]+$/,
                                    message: 'Address can only include letters and digits.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            initialValue={currentAdmin.phone_num}
                            name="phone_num"
                            label="Phone Number : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The Phone Number is Required',
                                },
                                {
                                    pattern: /^[0-9]+$/,
                                    message: 'Phone Number can only include numbers.',
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        {currentAdmin.role != 0 ?
                            <Form.Item
                                initialValue={currentTags}
                                name="responsibilities"
                                label="Permissions : "
                            >
                                <Select
                                    mode="multiple"
                                >
                                    {tags.map(t => {
                                        return (
                                            <Option key={t.id} value={t.id}>{t.responsibility_name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                            : null}
                        <div style={{ height: '40px' }}></div>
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
                                        onEdit(values);
                                    })
                                    .catch((info) => {
                                        console.log('Validate Failed:', info);
                                    });
                            }}
                        >
                            Submit
                        </Button>
                        <div style={{ height: '230px' }}></div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        tags: state.adminsReducer.tags,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        updateAdmin: (payload) => {
            dispatch(
                adminActions.updateAdmin(payload)
            )
        },
        getTags: () => {
            dispatch(
                adminActions.getTags()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminEdit);