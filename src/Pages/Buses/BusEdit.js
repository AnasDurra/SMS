import React, { useEffect, useState } from "react";
import { Button, Col, Divider, Form, Input, InputNumber, notification, PageHeader, Row, Select } from "antd";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as busActions from '../../redux/buses/actions';
import * as studentActions from '../../redux/Students/actions';


function BusEdit(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const { Option } = Select;

    const currentBus = location.state;
    console.log(currentBus);

    let currentStudents = [];
    currentBus.students.map(s => 
        currentStudents = currentStudents.concat(s.user_id)
    )

    const [selectedAddress, setSelectedAddress] = useState([]);

    useEffect(() => {
        props.getStudents();
        props.getAddresses();
    }, []);

    let students = props.students;
    let addresses = props.addresses;

    let initAD = [];
    currentBus.students.map(s => {
        if (!initAD.find(a => a === s.user.address)) {
            initAD = initAD.concat(s.user.address);
        }
    })


    const handleAddressSelect = (v) => {
        setSelectedAddress(selectedAddress.concat(v));
        console.log(selectedAddress);
    }

    const handleAddressDeSelect = (v) => {
        setSelectedAddress(selectedAddress.filter(a => a != v));
        console.log(selectedAddress);
    }


    const onEdit = (values) => {
        if (values.students_id.length > values.capacity) {
            notification.error({
                message: 'Too Much Students',
                placement: 'bottomRight'
            })
        }
        else {
            values.id = currentBus.id;
            props.editBus(values);
            navigate('/buses');
        }
        console.log(values);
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
                        <Form.Item
                            initialValue={currentBus.name}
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
                            initialValue={currentBus.capacity}
                            name="capacity"
                            label="Capacity : "
                            rules={[
                                {
                                    required: true,
                                    message: 'The capacity is required',
                                },
                            ]}
                        >
                            <InputNumber />
                        </Form.Item>

                        <Form.Item
                            initialValue={initAD}
                            name="addresses"
                            label="Adress : "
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
                            initialValue={currentBus.supervisor}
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
                            initialValue={currentBus.supervisor_num}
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
                            initialValue={currentBus.supervisor_address}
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
                            initialValue={currentStudents}
                            name="students_id"
                            label="Students : "
                        >
                            <Select
                                placeholder={'select students'}
                                mode="multiple"
                                // disabled={selectedAddress.length === 0}
                            >
                                {students.map(s => {
                                    if ((!s.student.bus_id && selectedAddress.includes(s.address))
                                        || s.student.bus_id === currentBus.id) {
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
                                        onEdit(values);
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
        : null )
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
        editBus: (payload) => {
            dispatch(
                busActions.editBus(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BusEdit);