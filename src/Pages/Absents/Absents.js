import { SearchOutlined } from "@ant-design/icons";
import { PageHeader, Table, Input, Button, Space } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import * as classRoomsActions from './../../redux/classrooms/actions';


const columns = [
    {
        title: 'Classroom Name',
        dataIndex: 'name',
        key: 'classroomName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'],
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
        title: 'Capacity',
        dataIndex: 'capacity',
        key: 'capacity',
        width: '20%',
    }
];


function Absents(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getClassrooms();
    }, []);

    const classRooms = props.classrooms;

    const toClassroom = (record) => {
        navigate('/absents/classroom/' + record.id, { state: record });
    }


    return (
        <div>
            {/* <PageLabel name="Absents"  /> */}
            <PageHeader title="Select Classroom :" />
            <Table
                rowKey="id"
                columns={columns}
                dataSource={classRooms ?? []}
                onRow={(record, rowIndex) => {
                    return {
                        onClick: event => toClassroom(record)
                    };
                }}
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClassrooms: () => {
            dispatch(
                classRoomsActions.getCalssrooms()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Absents);