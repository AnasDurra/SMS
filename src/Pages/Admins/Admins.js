import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Space, Table, Tag } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";
import * as adminActions from '../../redux/admins/actions';
import * as archiveActions from '../../redux/archive/actions';

const colors = ['geekblue', 'green', 'red', 'cyan', 'orange'];

function Admins(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getAdmins();
        props.check();
        props.getTags();
    }, [])

    const admins = props.admins;

    console.log(admins);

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
                            placeholder="Search..."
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
            title: 'Permissions',
            key: 'permissions',
            dataIndex: ['admin', 'responsibilities'],
            width: '45%',
            render: (responsibilities) => (
                <>
                    {responsibilities.map(c => {
                        let color = 'yellow';
                        if (c.responsibility_name == 'events')
                            color = colors[0];
                        else if (c.responsibility_name == 'transportation')
                            color = colors[1];
                        else if (c.responsibility_name == 'complaints')
                            color = colors[2];
                        else if (c.responsibility_name == 'library')
                            color = colors[3];
                        else if (c.responsibility_name == 'absents')
                            color = colors[4];

                        return (
                            <Tag color={color} key={c.id}>
                                {c.responsibility_name.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (record) => {
                return (
                    <div>
                        {props.checkYear ? props.checkYear.result == 1 ? record.role != 0 ?
                            <DeleteOutlined
                                style={{ marginRight: '17px' }}
                                onClick={() => {
                                    props.deleteAdmin({
                                        id: record.id
                                    })
                                }}
                            />
                            : null : null : null}
                        {props.checkYear ? props.checkYear.result == 1 ?

                            <EditOutlined
                                onClick={() => navigate('/admin/' + record.id + '/edit', { state: record })}
                            />
                            : null : null}
                    </div>
                )
            }
        },
    ];

    return (
        (admins && props.checkYear ?
            <div>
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
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        admins: state.adminsReducer.admins,
        checkYear: state.archiveReducer.check,
        tags: state.adminsReducer.tags,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getAdmins: () => {
            dispatch(
                adminActions.getAdmins()
            )
        },
        getTags: () => {
            dispatch(
                adminActions.getTags()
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