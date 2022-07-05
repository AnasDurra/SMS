import React, { useEffect, useState } from "react";
import { Form, Input, Button, Select, Typography, Divider, PageHeader } from 'antd';
import { Row, Col, Radio } from 'antd';
import { connect } from "react-redux";
import * as classActions from './../../redux/classes/actions';
import * as studentActions from './../../redux/Students/actions';
import { useNavigate } from "react-router-dom";
import * as busActions from '../../redux/buses/actions';

function StudentCreate(props) {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [radioValue, setRadioValue] = useState(1);
    const [adrsType, setAdrsType] = useState('select');
    const { Option } = Select;

    useEffect(() => {
        props.getClasses();
        props.getAddresses();
    }, [])

    let classes = props.classes;
    let addrs = props.addresses;

    const changeRadio = (e) => {
        setRadioValue(e.target.value);
    }

    const changeInput = () => {
        setAdrsType('input');
    }

    const onCreate = (values) => {
        console.log(values);
        // props.addStudent(values);
        // document.addEventListener('valid', function () {
        //     navigate('/students');
        // })
    }
    return (
        (classes.length !== 0 && addrs && addrs[0] ?
            <div>
                <PageHeader onBack={() => navigate('/students')} title="Add Student" />
                <Row>
                    <Col offset={5} span={19}>
                        <Form
                            form={form}
                            layout="vertical"
                            name="addStudent"
                            requiredMark={false}
                            wrapperCol={{
                                span: 20
                            }}
                        >
                            <Typography style={{ fontSize: '25px' }}>Student Data</Typography>
                            <Divider />
                            <Form.Item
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
                                name="address"
                                label={
                                    <div>
                                        <Row>
                                            <Typography>
                                                Address :
                                            </Typography>
                                            {adrsType === 'select' ?
                                                <Button
                                                    type="link"
                                                    size="small"
                                                    onClick={changeInput}
                                                >
                                                    not found?
                                                </Button>
                                                : null}
                                        </Row>
                                    </div>
                                }
                                rules={[
                                    {
                                        required: true,
                                        message: 'The Address is required.',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Address can only include letters.',
                                    },
                                ]}
                            >
                                {adrsType === 'select' ?
                                    <Select
                                        placeholder="select address"
                                        showSearch
                                    >
                                        {addrs[0].map((a) => {
                                            return <Option key={a.address}>{a.address}</Option>
                                        })}
                                    </Select>
                                    : <Input placeholder="enter address" />}
                            </Form.Item>
                            <Form.Item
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
                            <Form.Item
                                name="class_id"
                                label="Class : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please Select a Class',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder="select class"
                                >
                                    {classes.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                            <Typography style={{ fontSize: '25px' }}>Parent Data</Typography>
                            {/* <div style={{height: '20px'}}></div> */}
                            <Divider />
                            <Radio.Group size="large" onChange={changeRadio} value={radioValue}>
                                <Radio style={{ fontSize: '18px' }} value={1} >New</Radio>
                                <Radio style={{ fontSize: '18px' }} value={2} >Exist</Radio>
                            </Radio.Group>
                            <div style={{ height: '20px' }}></div>
                            {radioValue === 1 ?
                                <Row>
                                    <Col span={12}>
                                        <Form.Item
                                            wrapperCol={{
                                                span: 12
                                            }}
                                            name="parent_name"
                                            label="Name : "
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'The name is Required',
                                                },
                                                {
                                                    pattern: /^[a-zA-Z\s]+$/,
                                                    message: 'Name can only include letters.',
                                                },
                                            ]}
                                        >
                                            <Input />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12} pull={4}>
                                        <Form.Item
                                            wrapperCol={{
                                                span: 12,
                                            }}
                                            name="parent_phone_num"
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
                                    </Col>
                                </Row> :
                                <Form.Item
                                    wrapperCol={{
                                        span: 12
                                    }}
                                    name="parent_username"
                                    label="UserName : "
                                    rules={[
                                        {
                                            required: true,
                                            message: 'The UserName is Required',
                                        },
                                    ]}
                                >
                                    <Input />
                                </Form.Item>
                            }
                            <div style={{ height: '20px' }}></div>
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
                            >Submit</Button>
                            <div style={{ height: '60px' }}></div>
                        </Form>
                    </Col>
                </Row>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        addresses: state.busesReducer.addresses,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        addStudent: (paylaod) => {
            dispatch(
                studentActions.addStudent(paylaod)
            )
        },
        getAddresses: () => {
            dispatch(
                busActions.getAdresses()
            )
        },
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentCreate);