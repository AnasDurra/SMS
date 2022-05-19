import React, { useEffect } from "react";
import { Form, Input, Button, Space, Typography, Row, Col, Select, PageHeader } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as classesActions from '../../redux/classes/actions';
import * as scheduleActions from '../../redux/schedule/actions';

function Schedule(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getClasses();
    }, []);

    const { Option } = Select;

    let classes = props.classes;

    let currentClass = null;
    if (classes) {
        currentClass = classes.find(c => c.id === location.state.class_id);
    }

    const onFinish = values => {
        if (!values.sunday) {
            values.sunday = [];
        }
        else {
            values.sunday = values.sunday.map(v => v.subject);
        }
        if (!values.monday) {
            values.monday = [];
        }
        else {
            values.monday = values.monday.map(v => v.subject);
        }
        if (!values.tuesday) {
            values.tuesday = [];
        }
        else {
            values.tuesday = values.tuesday.map(v => v.subject);
        }
        if (!values.wednesday) {
            values.wednesday = [];
        }
        else {
            values.wednesday = values.wednesday.map(v => v.subject);
        }
        if (!values.thursday) {
            values.thursday = [];
        }
        else {
            values.thursday = values.thursday.map(v => v.subject);
        }
        values.classroom_id = location.state.id;
        console.log(values);
        props.addSchedule(values);
        navigate(-1);
    };

    return (
        (currentClass ?
            <Form name="dynamic_form_nest_item" onFinish={onFinish} autoComplete="off">
                <PageHeader title="Create Schedule" onBack={() => navigate(-1)} />
                <div style={{ height: '20px' }} ></div>
                <Form.Item
                    // label="Sunday"
                    name="sunday"
                >
                    <Row>
                        <Col offset={4} span={4}  >
                            <Typography>Sunday:</Typography>
                        </Col>
                        <Col offset={1} span={13} >
                            <Form.List name="sunday">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => {
                                            return (
                                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                    <Form.Item
                                                        {...restField}
                                                        name={[name, 'subject']}
                                                        rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                                    >
                                                        <Select
                                                            placeholder={'session ' + (key + 1)}
                                                            style={{ width: '130px' }}
                                                        >
                                                            {currentClass.subjects.map(s => {
                                                                return (
                                                                    <Option key={s.id} value={s.id}>{s.name}</Option>
                                                                );
                                                            })}
                                                        </Select>
                                                    </Form.Item>
                                                    <MinusCircleOutlined onClick={() => remove(name)} />
                                                </Space>
                                            )
                                        }
                                        )}
                                        <Form.Item>
                                            <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                                Add field
                                            </Button>
                                        </Form.Item>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                </Form.Item>



                <Form.Item
                    // label="Monday"
                    name="monday"
                >
                    <Row>
                        <Col offset={4} span={4}  >
                            <Typography>Monday:</Typography>
                        </Col>
                        <Col offset={1} span={13} >
                            <Form.List name="monday">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => {
                                            return (
                                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                    <Form.Item
                                                        {...restField}
                                                        name={[name, 'subject']}
                                                        rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                                    >
                                                        <Select
                                                            placeholder={'session ' + (key + 1)}
                                                            style={{ width: '130px' }}
                                                        >
                                                            {currentClass.subjects.map(s => {
                                                                return (
                                                                    <Option key={s.id} value={s.id}>{s.name}</Option>
                                                                );
                                                            })}
                                                        </Select>
                                                    </Form.Item>
                                                    <MinusCircleOutlined onClick={() => remove(name)} />
                                                </Space>
                                            )
                                        }
                                        )}
                                        <Form.Item>
                                            <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                                Add field
                                            </Button>
                                        </Form.Item>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                </Form.Item>

                <Form.Item
                    // label="Tuesday"
                    name="tuesday"
                >
                    <Row>
                        <Col offset={4} span={4}  >
                            <Typography>Tuesday:</Typography>
                        </Col>
                        <Col offset={1} span={13} >
                            <Form.List name="tuesday">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => {
                                            return (
                                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                    <Form.Item
                                                        {...restField}
                                                        name={[name, 'subject']}
                                                        rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                                    >
                                                        <Select
                                                            placeholder={'session ' + (key + 1)}
                                                            style={{ width: '130px' }}
                                                        >
                                                            {currentClass.subjects.map(s => {
                                                                return (
                                                                    <Option key={s.id} value={s.id}>{s.name}</Option>
                                                                );
                                                            })}
                                                        </Select>
                                                    </Form.Item>
                                                    <MinusCircleOutlined onClick={() => remove(name)} />
                                                </Space>
                                            )
                                        }
                                        )}
                                        <Form.Item>
                                            <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                                Add field
                                            </Button>
                                        </Form.Item>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                </Form.Item>

                <Form.Item
                    // label="Wednesday"
                    name="wednesday"
                >
                    <Row>
                        <Col offset={4} span={4}  >
                            <Typography>Wednesday:</Typography>
                        </Col>
                        <Col offset={1} span={13} >
                            <Form.List name="wednesday">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => {
                                            return (
                                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                    <Form.Item
                                                        {...restField}
                                                        name={[name, 'subject']}
                                                        rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                                    >
                                                        <Select
                                                            placeholder={'session ' + (key + 1)}
                                                            style={{ width: '130px' }}
                                                        >
                                                            {currentClass.subjects.map(s => {
                                                                return (
                                                                    <Option key={s.id} value={s.id}>{s.name}</Option>
                                                                );
                                                            })}
                                                        </Select>
                                                    </Form.Item>
                                                    <MinusCircleOutlined onClick={() => remove(name)} />
                                                </Space>
                                            )
                                        }
                                        )}
                                        <Form.Item>
                                            <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                                Add field
                                            </Button>
                                        </Form.Item>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                </Form.Item>

                <Form.Item
                    // label="Thursday"
                    name="thursday"
                >
                    <Row>
                        <Col offset={4} span={4}  >
                            <Typography>Wednesday:</Typography>
                        </Col>
                        <Col offset={1} span={13} >
                            <Form.List name="thursday">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => {
                                            return (
                                                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                    <Form.Item
                                                        {...restField}
                                                        name={[name, 'subject']}
                                                        rules={[{ required: true, message: 'Choose Subject For The Session' }]}
                                                    >
                                                        <Select
                                                            placeholder={'session ' + (key + 1)}
                                                            style={{ width: '130px' }}
                                                        >
                                                            {currentClass.subjects.map(s => {
                                                                return (
                                                                    <Option key={s.id} value={s.id}>{s.name}</Option>
                                                                );
                                                            })}
                                                        </Select>
                                                    </Form.Item>
                                                    <MinusCircleOutlined onClick={() => remove(name)} />
                                                </Space>
                                            )
                                        }
                                        )}
                                        <Form.Item>
                                            <Button style={{ width: '20%' }} type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                                Add field
                                            </Button>
                                        </Form.Item>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                </Form.Item>

                <Form.Item>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '180px',
                            width: '110px'
                        }}
                        type="primary"
                        htmlType="submit"
                    >
                        Submit
                    </Button>
                </Form.Item>
                <div style={{ height: '50px' }} ></div>
            </Form>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classesActions.getClasses()
            )
        },
        addSchedule: (payload) => {
            dispatch(
                scheduleActions.createSchedule(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Schedule);