import { SearchOutlined } from "@ant-design/icons";
import { Button, PageHeader, Table, Input, Space } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";
import * as actions from './../../redux/teachers/actions';
import * as archiveActions from '../../redux/archive/actions';

const columns = [
    {
        title: 'Teacher Name',
        dataIndex: 'name',
        key: 'teacherName',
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
        title: 'Phone Number',
        dataIndex: 'phone_num',
        key: 'phoneNumber',
        width: '20%'
    }
];

function Teachers(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getTeachers();
        props.check();
    }, []);

    let teachers = props.teachers;

    const toDetails = (record) => {
        navigate('/teachers/' + record.id, { state: record });
    }

    return (
        (teachers.length !== 0 ?
            <div>
                <PageHeader title='Teachers' />
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={teachers ?? []}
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
                        onClick={() => navigate('/teacher/create')}
                    >Add Teacher</Button>
                    : null : null}
                <div style={{ height: '160px' }}></div>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        teachers: state.teachersReducer.teachers,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                actions.getTeachers()
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Teachers);