import React, { useEffect, useState } from "react";
import { Descriptions, Typography, Table, PageHeader } from "antd";
import { connect } from "react-redux";
import * as parentsActions from './../../redux/parents/actions';
import * as studentsActions from './../../redux/Students/actions';
import { useLocation, useNavigate } from "react-router-dom";
import { EditOutlined } from "@ant-design/icons";
import AlertFeedback from "../../Components/AlertFeedback";
import * as archiveActions from '../../redux/archive/actions';

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'parentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
    },
    {
        title: 'Class',
        dataIndex: ['class', 'name'],
        key: 'className',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
    },
];

function ParentDetails(props) {

    const location = useLocation();
    const navigate = useNavigate();
    const currentParent = props.parents.find(p => p.id === location.state.id);

    const [nameError, setNameError] = useState(false);
    const [addressError, setAddressError] = useState(false);
    const [phoneError, setPhoneError] = useState(false);

    useEffect(() => {
        props.getStudents();
        props.check();
    }, []);

    let students = [];
    if (props.students) {
        students = props.students;
    }
    let studentsIds = [];
    if (props.students) {
        studentsIds = currentParent.parent.students.map(
            s => students.find(s1 => s1.id === s.user_id)
        );
    }

    const changeName = (name) => {
        const pattern = /^[a-zA-Z\s]+$/;
        if (name === currentParent.name) {
            console.log(name);
        }
        else if (pattern.test(name)) {
            props.updateParent({
                id: currentParent.id,
                name: name,
            })
            setNameError(false);
        }
        else {
            setNameError(true);
        }
    }

    const changeAddress = (address) => {
        const pattern = /^[a-zA-Z\s]+$/;
        if (address === currentParent.address) {
            console.log(address);
        }
        else if (pattern.test(address)) {
            props.updateParent({
                id: currentParent.id,
                address: address,
            })
            setAddressError(false);
        }
        else {
            setAddressError(true);
        }
    }
    const changeNumber = (number) => {
        const pattern = /^[0-9]+$/;
        if (number === currentParent.phone_num) {
            console.log(number);
        }
        else if (pattern.test(number)) {
            props.updateParent({
                id: currentParent.id,
                phone_num: number,
            })
            setPhoneError(false);
        }
        else {
            setPhoneError(true);
        }

    }

    const toDetails = (record) => {
        navigate('/students/' + record.id, { state: record });
    }

    return (
        (students.length !== 0 ?
            (props.checkYear ? props.checkYear.result == 1 ?
                <div>
                    <PageHeader title="Parent Info :" onBack={() => navigate(-1)} />
                    <Descriptions layout="vertical" bordered>
                        <Descriptions.Item span={3} label="Name">
                            <Typography.Text
                                editable={{
                                    onChange: changeName,
                                    tooltip: 'click to edit name',
                                    icon: <EditOutlined />
                                }}
                            >
                                {currentParent.name}
                            </Typography.Text>
                            {nameError ? <AlertFeedback
                                message="name should only contain letters"
                            /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Address">
                            <Typography.Text
                                editable={{
                                    onChange: changeAddress,
                                    tooltip: 'click to edit address',
                                    icon: <EditOutlined />
                                }}
                            >
                                {currentParent.address}
                            </Typography.Text>
                            {addressError ? <AlertFeedback
                                message="address should only contain letters"
                            /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Phone Number">
                            <Typography.Text
                                editable={{
                                    onChange: changeNumber,
                                    tooltip: 'click to edit phone number',
                                    icon: <EditOutlined />
                                }}
                            >
                                {currentParent.phone_num}
                            </Typography.Text>
                            {phoneError ? <AlertFeedback
                                message="phone should only contain digits"
                            /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Children">
                            <Table
                                rowKey="id"
                                style={{ width: '50%', }}
                                columns={columns}
                                dataSource={studentsIds}
                                pagination={false}
                                onRow={(record) => {
                                    return {
                                        onClick: event => toDetails(record)
                                    }
                                }}
                            />
                        </Descriptions.Item>
                    </Descriptions>
                </div>
                :
                <div>
                    <PageHeader title="Parent Info :" onBack={() => navigate(-1)} />
                    <Descriptions layout="vertical" bordered>
                        <Descriptions.Item span={3} label="Name">
                            <Typography.Text>
                                {currentParent.name}
                            </Typography.Text>
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Address">
                            <Typography.Text>
                                {currentParent.address}
                            </Typography.Text>
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Phone Number">
                            <Typography.Text>
                                {currentParent.phone_num}
                            </Typography.Text>
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Children">
                            <Table
                                rowKey="id"
                                style={{ width: '50%', }}
                                columns={columns}
                                dataSource={studentsIds}
                                pagination={false}
                                onRow={(record) => {
                                    return {
                                        onClick: event => toDetails(record)
                                    }
                                }}
                            />
                        </Descriptions.Item>
                    </Descriptions>
                </div>

                : null)
            : null)
    );
}

const mapStateToProps = state => {
    return {
        parents: state.parentsReducer.parents,
        students: state.studentsReducer.students,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getParents: () => {
            dispatch(
                parentsActions.getParents()
            )
        },
        updateParent: (payload) => {
            dispatch(
                parentsActions.updateParent(payload),
            )
        },
        getStudents: () => {
            dispatch(
                studentsActions.getStudents()
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ParentDetails);