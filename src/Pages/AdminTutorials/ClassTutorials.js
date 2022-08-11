import { SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Space, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";
import * as tutorialsActions from '../../redux/tutorials/actions';

const columns = [
    {
        title: 'Tutorial Name',
        dataIndex: 'name',
        key: 'tutorialName',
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
];

function ClassTutorials(props) {

    const navigate = useNavigate();

    const location = useLocation();
    useEffect(() => {
        props.getClassTutorials({
            class_id: location.state.id
        });
    }, []);

    const tutorials = props.classTutorials;

    console.log(tutorials);

    const toDetails = (record) => {
        console.log(record);
        navigate('/class/tutorial/' + record.id, { state: record });
    }

    return (
        // (!props.loading ?
            <div>
                <PageHeader title="Tutorials" onBack={() => navigate(-1)} />
                <Table
                    columns={columns}
                    dataSource={tutorials}
                    rowKey="id"
                    onRow={(record) => {
                        return {
                            onClick: event => toDetails(record)
                        }
                    }}
                />
            </div>
            // : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classTutorials: state.tutorialsReducer.classTutorials,
        loading: state.tutorialsReducer.loading,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClassTutorials: (payload) => {
            dispatch(
                tutorialsActions.getClassTutorials(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassTutorials);