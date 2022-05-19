import { Button, Col, Form, PageHeader, Row, Select, Space, Typography } from "antd";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as classesActions from '../../redux/classes/actions';
import * as scheduleActions from '../../redux/schedule/actions';

const days = [
    { name: 'Sunday', value: 1 },
    { name: 'Monday', value: 2 },
    { name: 'Tuesday', value: 3 },
    { name: 'Wednesday', value: 4 },
    { name: 'Thursday', value: 5 },
];

const sessions = [
    1, 2, 3, 4, 5, 6, 7, 8
];

function EditSchedule(props) {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        props.getClasses();
    }, []);

    let classes = props.classes;

    let currentClass = null;
    if (classes) {
        currentClass = classes.find(c => c.id === location.state.class_id);
    }

    const { Option } = Select;

    const onFinish = values => {
        console.log(values);
        values.classroom_id = location.state.id;
        props.editSchedule(values);
        navigate(-1);
    };

    return (
        <div>
            <Form name="dynamic_form_nest_item" onFinish={onFinish} autoComplete="off">
                <PageHeader title="Edit Schedule" onBack={() => navigate(-1)} />
                <Row>
                    <Col offset={7}>
                        <div style={{ height: '20px' }} ></div>
                        <Form.Item
                            // label="Sunday"
                            name="day"
                        >
                            <Select
                                placeholder="Select Day"
                                style={{ width: '280px' }}
                            >
                                {days.map(d => {
                                    return (
                                        <Option key={d.value} value={d.value}>{d.name}</Option>
                                    );
                                })}
                            </Select>
                        </Form.Item>

                        <Form.Item
                            // label="Sunday"
                            name="session_order"
                        >
                            <Select
                                placeholder="Select Session"
                                style={{ width: '280px' }}
                            >
                                {sessions.map(s => {
                                    return (
                                        <Option key={s} value={s}>{'Session ' + s}</Option>
                                    );
                                })}
                            </Select>
                        </Form.Item>

                        <Form.Item
                            // label="Sunday"
                            name="subject_id"
                        >
                            <Select
                                placeholder="Select Subject"
                                style={{ width: '280px' }}
                            >
                                {currentClass.subjects.map(s => {
                                    return (
                                        <Option key={s.id} value={s.id}>{s.name}</Option>
                                    );
                                })}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
                <div style={{height: '40px'}}></div>
                <Form.Item>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '240px',
                            width: '110px'
                        }}
                        type="primary"
                        htmlType="submit"
                    >
                        Submit
                    </Button>
                </Form.Item>
                <div style={{ height: '250px' }} ></div>
            </Form>
        </div>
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
        editSchedule: (payload) => {
            dispatch(
                scheduleActions.editSchedule(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(EditSchedule);