import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, PageHeader, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import * as adminActions from '../../redux/admins/actions';

function Admins(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getAdmins();
    }, [])

    const admins = props.admins;

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'adminName',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
        {
            title: 'Address',
            dataIndex: 'address',
            key: 'adminAddress',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend'],
            width: '40%'
        },
        {
            title: 'Phone Number',
            dataIndex: 'phone_num',
            key: 'phoneNumber',
            width: '20%'
        },
        {
            title: 'Actions',
            key: 'actions',
            width: '10%',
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
                            onClick={() => navigate('/admin/' + record.id + '/edit', {state: record})}
                        />
                    </div>
                )
            }
        }
    ];

    return (
        (admins ?
            <div>
                {/* <PageLabel name="All Admins" /> */}
                <PageHeader title='Admins' />
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={admins}
                />
                <div style={{ height: '100px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '60px' }}
                    type="primary"
                    onClick={() => navigate('/admin/create')}
                >
                    Add Admin
                </Button>
                <div style={{ height: '160px' }}></div>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        admins: state.adminsReducer.admins,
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
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Admins);