import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as archiveActions from '../../redux/archive/actions';
import * as classActions from '../../redux/classes/actions';
import { DownloadOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, Space, Table, PageHeader } from "antd";

function CertificatesClassrooms(props) {

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        props.getClassrooms();
        // props.check();
        props.getClasses();
    }, []);

    const classRooms = props.classrooms;
    const clas = location.state;
    let ac = [];

    if (classRooms) {
        ac = classRooms.filter(c => c.class_id == clas.id);
    }

    console.log(ac);

    const handleDownload = (record) => {
        console.log(record);
        props.downloadResults({
            classroom_id: record.id,
            moderator_id: props.user.data.id,
            name: record.name
        });
    }

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'classroomName',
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
            title: 'Capacity',
            dataIndex: 'capacity',
            key: 'capacity',
            width: '20%',
        },
        {
            title: 'Certificates Download',
            key: 'certificates',
            width: '15%',
            render: (record) => (
                <DownloadOutlined
                    style={{ paddingLeft: '60px' }}
                    onClick={() => handleDownload(record)} />
            )
        }
    ];

    return (
        <div>
            <PageHeader title={clas.name} onBack={() => navigate(-1)} />
            <Table
                rowKey="id"
                columns={columns}
                dataSource={ac ?? []}
                onRow={(record, rowIndex) => {
                    return {
                        // onClick: event => toDetails(record)
                    };
                }}
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
        checkYear: state.archiveReducer.check,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClassrooms: () => {
            dispatch(
                classRoomsActions.getCalssrooms()
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        },
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
        downloadResults: (payload) => {
            dispatch(
                classRoomsActions.downloadResults(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CertificatesClassrooms);