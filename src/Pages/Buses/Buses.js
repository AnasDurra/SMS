import { Button, PageHeader, Table, Input, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as busActions from '../../redux/buses/actions';
import * as archiveActions from '../../redux/archive/actions';

const columns = [
    {
        title: 'Bus Name',
        dataIndex: 'name',
        key: 'busName',
        //   sorter: (a, b) => a.name.length - b.name.length,
        //   sortDirections: ['ascend', 'descend', 'ascend'] //To prevent going to default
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
            return record.name.toLowerCase().includes(value.toLowerCase());
        }
    },
    {
        title: 'Supervisor Phone Number',
        dataIndex: 'supervisor_num',
        key: 'phoneNumber',
        width: '30%'
    }
];


function Buses(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getBuses();
        props.check();
    }, []);

    const buses = props.buses;

    const toDetails = (record) => {
        navigate('/buses/' + record.id, { state: record });
    }

    return (
        <div>
            <PageHeader title='Buses' />
            <Table
                columns={columns}
                dataSource={buses ?? []}
                rowKey="id"
                onRow={(record, rowIndex) => {
                    return {
                        onClick: event => toDetails(record)
                    };
                }}
            />
            <div style={{ height: '100px' }}></div>

            {props.checkYear ? props.checkYear.result == 1 ?
            <Button
                style={{ position: 'absolute', right: '60px' }}
                type="primary"
                onClick={() => navigate('/bus/create')}
            >
                Add New Bus
            </Button>
            : null : null}

            <div style={{ height: '180px' }}></div>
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
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Buses);