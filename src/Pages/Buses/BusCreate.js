import { Button, Col, Divider, Form, Input, InputNumber, notification, PageHeader, Row, Select, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import Spinner from '../../Components/Spinner';
import * as busActions from '../../redux/buses/actions';
import * as studentActions from '../../redux/Students/actions';

function BusCreate(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { Option } = Select;
    const [capacityError, setcapacityError] = useState("");
    const [selectedAddress, setSelectedAddress] = useState([]);

    useEffect(() => {
        props.getStudents();
        props.getAddresses();
    }, []);

    let students = props.students;
    let addresses = props.addresses;


    const handleAddressSelect = (v) => {
        setSelectedAddress(selectedAddress.concat(v));
    }

    const handleAddressDeSelect = (v) => {
        setSelectedAddress(selectedAddress.filter(a => a != v));
        let ss = form.getFieldValue('students_id');
        let so = [];
        students.map(s => {
            if (ss.includes(s.id)) {
                so = so.concat(s);
            }
        });
        so = so.filter(s => s.address != v);

        let si = [];
        so.map(s => {
            si = si.concat(s.id);
        })

        form.setFieldsValue({
            'students_id': si
        });
    }


    const onCreate = (values) => {
        if (values.students_id.length > values.capacity) {
            notification.error({
                message: 'Too Much Students',
                placement: 'bottomRight'
            })
        }
        else {
            props.addBus(values);
            navigate('/buses');
        }
    }

    const checkError = (v) => {
        if (v > 50 || v < 0) {
            setcapacityError('error');
        }
        else {
            setcapacityError('');
        }
    }


    return (
        (students && addresses && addresses[0] ?
            <div>
                <Row>
                    <PageHeader onBack={() => navigate(-1)} title="Add Bus" />
                    <Col offset={5} span={19}>

                        <Form
                            form={form}
                            layout="vertical"
                            name="addBus"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            <Typography style={{ fontSize: '25px' }}>Bus Data</Typography>
                            <Divider />
                            <Form.Item
                                name="name"
                                label="Bus Name : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The name is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Name can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="capacity"
                                label="Capacity : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The capacity is required',
                                    },
                                ]}
                            >
                                <InputNumber
                                    onChange={(e) => checkError(e)}
                                    controls={false}
                                    status={capacityError}
                                />
                            </Form.Item>

                            <Form.Item
                                name="addresses"
                                label="Address : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The address is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select address'}
                                    mode="multiple"
                                    onSelect={handleAddressSelect}
                                    onDeselect={handleAddressDeSelect}
                                >
                                    {addresses[0].map(a => {
                                        return (
                                            <Option key={a.address} value={a.address}>{a.address}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            <Divider />

                            <Form.Item
                                name="supervisor"
                                label="Supervisor Name : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The name is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Name can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="supervisor_num"
                                label="Supervisor Phone Number : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The number is required',
                                    },
                                    {
                                        pattern: /^[0-9]+$/,
                                        message: 'number can only include digits.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="supervisor_address"
                                label="Supervisor Address : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The address is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'address can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Divider />

                            <Form.Item
                                initialValue={[]}
                                name="students_id"
                                label="Students : "
                            >
                                <Select
                                    placeholder={'select students'}
                                    mode="multiple"
                                    disabled={selectedAddress.length === 0}
                                >
                                    {students.map(s => {
                                        if (!s.student.bus_id && selectedAddress.includes(s.address)) {
                                            return (
                                                <Option key={s.id} value={s.id}>{s.name}</Option>
                                            );
                                        }
                                    })}
                                </Select>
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
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        students: state.studentsReducer.students,
        addresses: state.busesReducer.addresses
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getAddresses: () => {
            dispatch(
                busActions.getAdresses()
            )
        },
        addBus: (payload) => {
            dispatch(
                busActions.addBus(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BusCreate);