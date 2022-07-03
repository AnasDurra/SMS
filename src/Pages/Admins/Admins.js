import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Space, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as adminActions from '../../redux/admins/actions';
import * as archiveActions from '../../redux/archive/actions';

function Admins(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getAdmins();
        props.check();
    }, [])

    const admins = props.admins;

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'adminName',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend'],
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                return (
                    <div style={{ padding: 8 }}>
                        <Input
                            style={{ marginBottom: 8, display: 'block' }}
                            placeholder="Search For Admin"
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
            title: 'Address',
            dataIndex: 'address',
            key: 'adminAddress',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend'],
        },
        {
            title: 'Phone Number',
            dataIndex: 'phone_num',
            key: 'phoneNumber',
        },
        {
            title: 'Username',
            dataIndex: 'username',
            key: 'userName',
        },
        {
            title: 'Password',
            dataIndex: 'password',
            key: 'password',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (record) => {
                return (
                    <div>
                        <DeleteOutlined
                            style={{ marginRight: '17px' }}
                            onClick={() => {
                                props.deleteAdmin({
                                    id: record.id
                                })
                            }}
                        />
                        <EditOutlined
                            onClick={() => navigate('/admin/' + record.id + '/edit', { state: record })}
                        />
                    </div>
                )
            }
        },
    ];

    return (
        (admins && props.checkYear ?
            <div>
                {/* <PageLabel name="All Admins" /> */}
                <PageHeader title='Admins' />
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={admins}
                />
                <div style={{ height: '100px' }}></div>
                {props.checkYear.result == 1 ?
                    <Button
                        style={{ position: 'absolute', right: '60px' }}
                        type="primary"
                        onClick={() => navigate('/admin/create')}
                    >
                        Add Admin
                    </Button>
                    : null}
                <div style={{ height: '160px' }}></div>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        admins: state.adminsReducer.admins,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getAdmins: () => {
            dispatch(
                adminActions.getAdmins()
            )
        },
        deleteAdmin: (payload) => {
            dispatch(
                adminActions.deleteAdmin(payload)
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Admins);