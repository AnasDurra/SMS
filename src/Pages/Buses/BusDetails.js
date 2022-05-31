import { Button, Descriptions, PageHeader, Table, Typography } from "antd";
import React from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as busActions from '../../redux/buses/actions';

const columns = [
    {
        title: 'Student Name',
        dataIndex: ['user', 'name'],
        key: 'studentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'] //To prevent going to default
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
        // title: 'Student Name',
        // dataIndex: ['user', 'name'],
        key: 'studentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
        render: (record) => (
            <Typography>
                {record}
            </Typography>
          )
    },
];

function BusDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    const currentBus = location.state;
    console.log(currentBus);

    let addresses = [];
    currentBus.students.map(s => {
        if (!addresses.find(a => a === s.user.address)) {
            addresses = addresses.concat(s.user.address);
        }
    })

    console.log(addresses);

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
                <Descriptions.Item span={3} label="Address">
                    <Table
                        showHeader={false}
                        rowKey="user_id"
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
            <div style={{ height: '50px' }}></div>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        buses: state.busesReducer.buses,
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
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BusDetails);