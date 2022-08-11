import { SearchOutlined } from "@ant-design/icons";
import { Button, Descriptions, PageHeader, Table, Typography, Space, Input } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as busActions from '../../redux/buses/actions';
import * as archiveActions from '../../redux/archive/actions';

const columns = [
    {
        title: 'Student Name',
        dataIndex: ['user', 'name'],
        key: 'studentName',
        sorter: (a, b) => a.user.name.length - b.user.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
            return (
                <div style={{ padding: 8 }}>
                    <Input
                        style={{ marginBottom: 8, display: 'block' }}
                        placeholder="Search For Student"
                        value={selectedKeys[0]}
                        onChange={(e) => {
                            setSelectedKeys(e.target.value ? [e.target.value] : []);
                            confirm({ closed: false });
                        }}
                        onPressEnter={() => {
                            confirm();
                        }}
                        onBlur={() => {
                            confirm();
                        }}
                    />
                    <Space>
                        <Button
                            size="small"
                            style={{ width: 90 }}
                            type="primary"
                            onClick={() => confirm()}
                            icon={<SearchOutlined />}
                        >
                            Search
                        </Button>
                        <Button
                            size="small"
                            style={{ width: '90px' }}
                            onClick={() => clearFilters({ confirm: true, closed: false })}
                        >
                            Reset
                        </Button>
                    </Space>
                </div>
            )
        },
        filterIcon: () => {
            return <SearchOutlined />
        },
        onFilter: (value, record) => {
            return record.user.name.toLowerCase().includes(value.toLowerCase());
        }
    },
    {
        title: 'Phone Number',
        dataIndex: ['user', 'phone_num'],
        key: 'phoneNumber',
        width: '20%'
    }
];

const addressColumns = [
    {
        key: 'studentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
        // render: (record) => (
        //     <Typography>
        //         {record}
        //     </Typography>
        // )
        dataIndex: 'address'
    },
];

function BusDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.check();
    }, []);

    const currentBus = location.state;

    let addresses = [];
    currentBus.students.map(s => {
        if (!addresses.find(a => a === s.user.address)) {
            addresses = addresses.concat({
                address: s.user.address 
            });
        }
    })

    const handleDelete = (id) => {
        props.deleteBus({
            id: id
        });
        navigate('/buses');
    }

    return (
        <div>
            <PageHeader onBack={() => navigate(-1)} title="Bus Info :" />
            <Descriptions layout="vertical" bordered>
                <Descriptions.Item span={3} label="Bus Name">{currentBus.name}</Descriptions.Item>
                <Descriptions.Item span={3} label="Capacity">{currentBus.capacity}</Descriptions.Item>
                <Descriptions.Item span={3} label="Addresses">
                    <Table
                        showHeader={false}
                        rowKey="address"
                        style={{ width: '70%', }}
                        columns={addressColumns}
                        dataSource={addresses ?? []}
                        pagination={false}
                    />
                </Descriptions.Item>
                <Descriptions.Item span={3} label="Supervisor Name">{currentBus.supervisor}</Descriptions.Item>
                <Descriptions.Item span={3} label="Supervisor Phone Number">{currentBus.supervisor_num}</Descriptions.Item>
                <Descriptions.Item span={3} label="Supervisor Address">{currentBus.supervisor_address}</Descriptions.Item>
                <Descriptions.Item span={3} label="Students">
                    <Table
                        // showHeader={false}
                        rowKey="user_id"
                        style={{ width: '70%', }}
                        columns={columns}
                        dataSource={currentBus.students ?? []}
                        pagination={false}
                    />
                </Descriptions.Item>
            </Descriptions>

            <div style={{ height: '30px' }}></div>
            {props.checkYear ? props.checkYear.result == 1 ?
                <Button
                    style={{ position: 'absolute', right: '240px', width: '80px' }}
                    type="primary"
                    onClick={() =>
                        navigate('/buses/' + currentBus.id + '/edit',
                            { state: currentBus }
                        )
                    }
                >
                    Edit
                </Button>
                : null : null}
            {props.checkYear ? props.checkYear.result == 1 ?
                <DeleteConfirm confirm={() => handleDelete(currentBus.id)}>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '100px',
                            background: '#ff4c4c',
                            borderColor: '#ff4c4c',
                        }}
                        type="primary"
                    >
                        Delete Bus
                    </Button>
                </DeleteConfirm>
                : null : null}
            <div style={{ height: '50px' }}></div>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        buses: state.busesReducer.buses,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getBuses: () => {
            dispatch(
                busActions.getBuses()
            )
        },
        deleteBus: (payload) => {
            dispatch(
                busActions.deleteBus(payload)
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BusDetails);